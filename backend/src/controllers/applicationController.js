import Application from "../models/Application.js";
import JobPosting from "../models/JobPosting.js";
import ApplicationStatusHistory from "../models/ApplicationStatusHistory.js";
import User from "../models/User.js";
import mongoose from "mongoose";

export const listApplications = async (req, res) => {
    try {
        let applications;
        const { jobId } = req.query;

        if (req.user.role === "STUDENT") {
            applications = await Application.find({ student_id: req.user.id }).populate("job_id");
        } else if (req.user.role === "EMPLOYER") {
            const jobs = await JobPosting.find({ employer_id: req.user.id });
            const jobIds = jobs.map(job => job._id);
            const filters = { job_id: { $in: jobIds } };

            if (jobId) {
                const ownsRequestedJob = jobIds.some(id => id.toString() === jobId);
                if (!ownsRequestedJob) {
                    return res.status(403).json({ message: "Not authorized to view applicants for this job" });
                }
                filters.job_id = jobId;
            }

            const applicationDocs = await Application.find(filters).populate("job_id");
            const studentIds = [
                ...new Set(applicationDocs.map((application) => application.student_id?.toString()).filter(Boolean))
            ];
            const validStudentIds = studentIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
            const students = await User.find({ _id: { $in: validStudentIds } }).select("name email");
            const studentMap = new Map(
                students.map((student) => [student._id.toString(), student])
            );

            applications = applicationDocs.map((application) => {
                const appObject = application.toObject();
                appObject.student_id = studentMap.get(application.student_id?.toString()) || {
                    _id: application.student_id,
                    name: "Student",
                    email: "Unavailable"
                };
                return appObject;
            });
        } else {
            const applicationDocs = await Application.find().populate("job_id");
            const studentIds = [
                ...new Set(applicationDocs.map((application) => application.student_id?.toString()).filter(Boolean))
            ];
            const validStudentIds = studentIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
            const students = await User.find({ _id: { $in: validStudentIds } }).select("name email");
            const studentMap = new Map(
                students.map((student) => [student._id.toString(), student])
            );

            applications = applicationDocs.map((application) => {
                const appObject = application.toObject();
                appObject.student_id = studentMap.get(application.student_id?.toString()) || {
                    _id: application.student_id,
                    name: "Student",
                    email: "Unavailable"
                };
                return appObject;
            });
        }

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({ message: "Error fetching applications" });
    }
};

export const createApplication = async (req, res) => {
    try {
        const { job_id } = req.body;

        const job = await JobPosting.findById(job_id);

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        if (job.status !== "ACTIVE") {
            return res.status(400).json({ message: "Can only apply to ACTIVE jobs" });
        }

        if (new Date(job.deadline) < new Date()) {
            return res.status(400).json({ message: "Deadline has passed" });
        }

        const existingApplication = await Application.findOne({
            job_id,
            student_id: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({ message: "You already applied to this job" });
        }

        const application = await Application.create({
            job_id,
            student_id: req.user.id,
            status: "SUBMITTED"
        });

        await ApplicationStatusHistory.create({
            application_id: application._id,
            previous_status: null,
            new_status: "SUBMITTED",
            changed_by: req.user.id
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: "Error creating application" });
    }
};

export const updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body;

        const allowedTransitions = {
            SUBMITTED: ["SHORTLISTED", "REJECTED"],
            SHORTLISTED: ["INTERVIEW", "REJECTED"],
            INTERVIEW: ["OFFER", "REJECTED"],
            OFFER: ["ACCEPTED", "REJECTED"],
            ACCEPTED: [],
            REJECTED: []
        };

        const application = await Application.findById(applicationId).populate("job_id");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        if (application.job_id.employer_id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to update this application" });
        }

        if (!allowedTransitions[application.status].includes(status)) {
            return res.status(400).json({
                message: `Invalid application status transition from ${application.status} to ${status}`
            });
        }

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
        res.status(500).json({ message: "Error updating application status" });
    }
};

export const getApplicationStatusHistory = async (req, res) => {
    try {
        const { applicationId } = req.params;

        const application = await Application.findById(applicationId).populate("job_id");

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        if (
            req.user.role === "STUDENT" &&
            application.student_id.toString() !== req.user.id
        ) {
            return res.status(403).json({ message: "Not authorized to view this application history" });
        }

        if (
            req.user.role === "EMPLOYER" &&
            application.job_id.employer_id.toString() !== req.user.id
        ) {
            return res.status(403).json({ message: "Not authorized to view this application history" });
        }

        const history = await ApplicationStatusHistory.find({
            application_id: applicationId
        }).sort({ changed_at: 1 });

        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: "Error fetching application status history" });
    }
};
