import mongoose from "mongoose";

const applicationStatusHistorySchema = new mongoose.Schema(
    {
        application_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Application",
            required: true
        },
        previous_status: {
            type: String,
            default: null
        },
        new_status: {
            type: String,
            required: true
        },
        changed_by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        changed_at: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const ApplicationStatusHistory = mongoose.model("ApplicationStatusHistory", applicationStatusHistorySchema);

export default ApplicationStatusHistory;