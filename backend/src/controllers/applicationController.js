import Application from "../models/Application.js";
import JobPosting from "../models/JobPosting.js";
import ApplicationStatusHistory from "../models/ApplicationStatusHistory.js";
import User from "../models/User.js";
import Document from "../models/Document.js"; // New Import
import mongoose from "mongoose";

export const listApplications = async (req, res) => {
    try {
        let applications;
        const { jobId } = req.query;

        if (req.user.role === "STUDENT") {
            applications = await Application.find({ student_id: req.user.id })
                .populate("job_id")
                .populate({ path: "resume_id", select: "fileName" });
        } else if (req.user.role === "EMPLOYER") {
            const jobs = await JobPosting.find({ employer_id: req.user.id });
            const jobIds = jobs.map(job => job._id);
            const filters = { job_id: { $in: jobIds } };

            if (jobId && jobId !== 'undefined') { 
                filters.job_id = jobId;
            }

            const applicationDocs = await Application.find(filters)
                .populate("job_id")
                .populate("resume_id");
            
            const studentIds = [
                ...new Set(applicationDocs
                    .map(app => app.student_id?.toString())
                    .filter(id => id && id !== "undefined")) 
            ];
            
            const users = await User.find({ _id: { $in: studentIds } }).select("name email");
            const userMap = new Map(users.map(u => [u._id.toString(), u]));

            applications = applicationDocs.map(app => {
                const appObj = app.toObject();
                const sid = app.student_id?.toString();
                appObj.student_id = userMap.get(sid) || { _id: sid, name: "Unknown Student" };
                return appObj;
            });
        }
        res.status(200).json(applications || []);
    } catch (error) {
        console.error("CRITICAL ERROR IN listApplications:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

export const createApplication = async (req, res) => {
    try {
        const { jobId, resumeId } = req.body; 
        const studentId = req.user.id;

        const job = await JobPosting.findById(jobId);
        if (!job || job.status !== "ACTIVE") {
            return res.status(400).json({ message: "Only ACTIVE jobs accept applications." });
        }

        const existingApp = await Application.findOne({ job_id: jobId, student_id: studentId });
        if (existingApp) {
            return res.status(400).json({ message: "You have already applied for this job." });
        }

        if (!resumeId) {
            return res.status(400).json({ message: "A resume must be selected to apply." });
        }

        const application = new Application({
            job_id: jobId,
            student_id: studentId,
            resume_id: resumeId,
            status: "SUBMITTED"
        });

        const savedApplication = await application.save();

        await ApplicationStatusHistory.create({
            application_id: savedApplication._id,
            new_status: "SUBMITTED",
            changed_by: studentId
        });

        res.status(201).json(savedApplication);
    } catch (error) {
        res.status(500).json({ message: "Error creating application" });
    }
};

export const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body;

        const application = await Application.findById(applicationId);
        if (!application) return res.status(404).json({ message: "Not found" });

        const previousStatus = application.status;
        application.status = status;
        await application.save();

        await ApplicationStatusHistory.create({
            application_id: application._id,
            previous_status: previousStatus,
            new_status: status,
            changed_by: req.user.id
        });

        res.status(200).json(application);
    } catch (error) {
        res.status(500).json({ message: "Error updating status" });
    }
};

export const getApplicationStatusHistory = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const application = await Application.findById(applicationId).populate("job_id");

        if (!application) return res.status(404).json({ message: "Not found" });

        const history = await ApplicationStatusHistory.find({ application_id: applicationId }).sort({ changed_at: 1 });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: "Error fetching history" });
    }
};