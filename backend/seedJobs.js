import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js'; // Added User model import
import JobPosting from './src/models/JobPosting.js';

dotenv.config();

const runSeeder = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    // Find an employer in the database
    const employer = await User.findOne({ role: 'EMPLOYER' });

    if (!employer) {
      console.error("Error: No user with role 'EMPLOYER' found in database.");
      console.log("Please register an Employer account on the frontend first.");
      process.exit(1);
    }

    const EMPLOYER_ID = employer._id;
    console.log(`Linking jobs to Employer: ${employer.name} (${EMPLOYER_ID})`);

    const seedJobs = [
      {
        employer_id: EMPLOYER_ID,
        title: "Junior Full-Stack Developer",
        description: "Join our team to build modern web applications using the MERN stack.",
        requirements: ["Node.js", "React", "MongoDB"],
        deadline: new Date("2026-12-31"),
        status: "ACTIVE"
      },
      {
        employer_id: EMPLOYER_ID,
        title: "QA Automation Intern",
        description: "Help us ensure software quality through automated testing scripts.",
        requirements: ["JavaScript", "Selenium", "Jest"],
        deadline: new Date("2026-11-15"),
        status: "ACTIVE"
      },
      {
        employer_id: EMPLOYER_ID,
        title: "Frontend Developer (React)",
        description: "Focus on building beautiful and responsive user interfaces.",
        requirements: ["HTML/CSS", "React", "TypeScript"],
        deadline: new Date("2026-10-01"),
        status: "ACTIVE"
      }
    ];

    await JobPosting.deleteMany({});
    await JobPosting.insertMany(seedJobs);
    
    console.log("Successfully seeded 3 active job postings!");
    process.exit();
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

runSeeder();