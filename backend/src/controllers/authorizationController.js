import User from "../models/User.js";
import Student from "../models/Student.js";
import Employer from "../models/Employer.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config.js";

// REGISTER
export const register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Create the User (Auth Data)
        const newUser = new User({
            name,
            email,
            password_hash: password, 
            role: role.toUpperCase(),
            is_active: true
        });

        const savedUser = await newUser.save();

        // Create the Profile based on role
        if (savedUser.role === 'STUDENT') {
            await Student.create({
                user: savedUser._id,
                fullName: name,
                program: "Not Assigned" // Placeholder for Phase III form updates
            });
        } else if (savedUser.role === 'EMPLOYER') {
            await Employer.create({
                user: savedUser._id,
                companyName: `${name}'s Company` // Placeholder name
            });
        }

        res.status(201).json({ message: "Registration successful. Profile created." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error during registration" });
    }
};

// LOGIN
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Check active status
        if (!user.is_active) {
            return res.status(403).json({ message: "Account suspended" });
        }

        // Using instance method defined in User.js
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate JWT using centralized config
        const token = jwt.sign(
            { id: user._id, role: user.role },
            config.jwtSecret,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            token,
            user: { 
                id: user._id, 
                name: user.name,
                email: user.email, 
                role: user.role 
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};