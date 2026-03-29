import JobPosting from "../models/JobPosting.js";

export const listJobs = async (req, res) => {
    try {
        let jobs;

        if (req.user.role === "EMPLOYER") {
            jobs = await JobPosting.find({ employer_id: req.user.id });
        } else if (req.user.role === "STUDENT") {
            jobs = await JobPosting.find({ status: "ACTIVE" });
        } else {
            jobs = await JobPosting.find();
        }

        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching jobs" });
    }
};

export const createJob = async (req, res) => {
    try {
        const { title, description, requirements, deadline, status } = req.body;

        const newJob = await JobPosting.create({
            employer_id: req.user.id,
            title,
            description,
            requirements,
            deadline,
            status: status || "DRAFT"
        });

        res.status(201).json(newJob);
    } catch (error) {
        res.status(500).json({ message: "Error creating job" });
    }
};

export const updateJobStatus = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { status } = req.body;

        const allowedTransitions = {
            DRAFT: ["ACTIVE"],
            ACTIVE: ["CLOSED"],
            CLOSED: ["ARCHIVED"],
            ARCHIVED: []
        };

        const job = await JobPosting.findById(jobId);

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        if (job.employer_id.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to update this job" });
        }

        if (!allowedTransitions[job.status].includes(status)) {
            return res.status(400).json({ message: `Invalid job status transition from ${job.status} to ${status}` });
        }

        job.status = status;
        await job.save();

        res.status(200).json(job);
    } catch (error) {
        res.status(500).json({ message: "Error updating job status" });
    }
};