import Student from "../models/Student.js";
import Employer from "../models/Employer.js";

// Get current user's profile
export const getProfile = async (req, res) => {
  try {
    let profile;
    if (req.user.role === 'STUDENT') {
      profile = await Student.findOne({ user: req.user.id }).populate("user", "name email");
    } else if (req.user.role === 'EMPLOYER') {
      profile = await Employer.findOne({ user: req.user.id }).populate("user", "name email");
    }

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// Update current user's profile
export const updateProfile = async (req, res) => {
  try {
    const role = req.user.role;
    let updatedProfile;

    if (role === 'STUDENT') {
      const { fullName, program, GPA, skills, bio } = req.body;
      updatedProfile = await Student.findOneAndUpdate(
        { user: req.user.id },
        { fullName, program, GPA, skills, bio },
        { new: true, runValidators: true }
      );
    } else if (role === 'EMPLOYER') {
      const { companyName, industry, location, contact_email } = req.body;
      updatedProfile = await Employer.findOneAndUpdate(
        { user: req.user.id },
        { companyName, industry, location, contact_email },
        { new: true, runValidators: true }
      );
    }

    if (!updatedProfile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      profile: updatedProfile
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating profile" });
  }
};

// GET a specified student's profile by their User ID (for Employers)
export const getStudentProfilePublic = async (req, res) => {
  try {
    const { userId } = req.params;
    const profile = await Student.findOne({ user: userId }).populate("user", "name email");

    if (!profile) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: "Error fetching student profile" });
  }
};