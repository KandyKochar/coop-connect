import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        job_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "JobPosting",
            required: true
        },
        student_id: {
            type: mongoose.Schema.Types.Mixed,
            ref: "User",
            required: true
        },
        resume_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Document",
            required: false
        },
        status: {
            type: String,
            enum: ["SUBMITTED", "SHORTLISTED", "INTERVIEW", "OFFER", "ACCEPTED", "REJECTED"],
            default: "SUBMITTED"
        },
        applied_at: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;