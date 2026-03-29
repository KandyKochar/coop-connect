import mongoose from "mongoose";

const jobPostingSchema = new mongoose.Schema(
    {
        employer_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        requirements: {
            type: [String],
            default: []
        },
        deadline: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: ["DRAFT", "ACTIVE", "CLOSED", "ARCHIVED"],
            default: "DRAFT"
        }
    },
    { timestamps: true }
);

const JobPosting = mongoose.model("JobPosting", jobPostingSchema);

export default JobPosting;