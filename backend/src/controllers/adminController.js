import User from "../models/User.js";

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