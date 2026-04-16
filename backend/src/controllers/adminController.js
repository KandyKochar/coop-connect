import User from "../models/User.js";
import JobPosting from "../models/JobPosting.js";
import Application from "../models/Application.js";
import mongoose from "mongoose";

// Approve or Suspend accounts
export const toggleUserStatus = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId);

        if (!user) return res.status(404).json({ message: "User not found" });

        // Toggle the active status
        user.is_active = !user.is_active;
        await user.save();

        res.status(200).json({ 
            message: `User status updated`, 
            user: { email: user.email, is_active: user.is_active } 
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating user status" });
    }
};

// View all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password_hash");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users" });
    }
};

// Fetch all jobs for Admin visibility
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await JobPosting.find().populate("employer_id", "name email");
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Fetch all applications for Admin visibility
export const getAllApplications = async (req, res) => {
    try {
        const applicationDocs = await Application.find().populate("job_id");
        
        const userIds = new Set();
        applicationDocs.forEach(app => {
            if (app.student_id) userIds.add(app.student_id.toString());
            if (app.job_id?.employer_id) userIds.add(app.job_id.employer_id.toString());
        });

        const validObjectIds = Array.from(userIds).filter(id => mongoose.Types.ObjectId.isValid(id));
        const users = await User.find({ _id: { $in: validObjectIds } }).select("name email");
        const userMap = new Map(users.map(u => [u._id.toString(), u]));

        const applications = applicationDocs.map(app => {
            const appObj = app.toObject();
            
            const student = userMap.get(app.student_id?.toString());
            appObj.student_id = student || { _id: app.student_id, name: "External/SSO User" };

            if (appObj.job_id) {
                const employer = userMap.get(app.job_id.employer_id?.toString());
                appObj.job_id.employer_id = employer || { _id: app.job_id.employer_id, name: "System Admin" };
            }

            return appObj;
        });

        res.status(200).json(applications);
    } catch (error) {
        console.error("Admin Apps Fetch Error:", error);
        res.status(500).json({ message: "Failed to compile system-wide application data" });
    }
};