import JobPosting from "../models/JobPosting.js";
import Application from "../models/Application.js";

const checkDeadline = async (req, res, next) => {
  try {
    const job = await JobPosting.findById(req.body.jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (new Date() > new Date(job.deadline)) {
      return res.status(400).json({ message: "Deadline passed" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

const checkStudentOwnApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.applicationId);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (application.student_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

const checkEmployerOwnPosting = async (req, res, next) => {
  try {
    const job = await JobPosting.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.employer_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    next();
  } catch (error) {
    next(error);
  }
};

export {
  checkDeadline,
  checkStudentOwnApplication,
  checkEmployerOwnPosting
};