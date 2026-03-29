import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        job_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "JobPosting",
            required: true
        },
        student_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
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