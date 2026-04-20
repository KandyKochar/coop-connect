import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Student from './src/models/Student.js';
import Employer from './src/models/Employer.js';

dotenv.config();

const seedUsers = async () => {
  try {
    // Ensure we connect using the URI from your .env
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding...");

    // 1. Clear existing data to prevent collisions
    await User.deleteMany({});
    await Student.deleteMany({});
    await Employer.deleteMany({});

    // 2. Generate a single verified hash for 'password123'
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 3. Prepare User Documents
    const adminData = {
      name: 'System Admin',
      email: 'admin@example.com',
      password_hash: hashedPassword,
      role: 'ADMIN'
    };

    const employerData = {
      name: 'Jane Doe',
      email: 'jane@techcorp.com',
      password_hash: hashedPassword,
      role: 'EMPLOYER'
    };

    const studentData = {
      name: 'John Smith',
      email: 'john@university.edu',
      password_hash: hashedPassword,
      role: 'STUDENT'
    };

    const createdUsers = await User.insertMany([adminData, employerData, studentData]);
    const adminUser = createdUsers[0];
    const employerUser = createdUsers[1];
    const studentUser = createdUsers[2];

    // 5. Create associated Profiles
    await Employer.create({
      user: employerUser._id,
      companyName: 'TechCorp Solutions',
      industry: 'Software Engineering',
      location: 'Toronto, ON',
      contact_email: 'hiring@techcorp.com'
    });

    await Student.create({
      user: studentUser._id,
      fullName: 'John Smith',
      program: 'Computer Science',
      GPA: 3.9,
      skills: ['React', 'Node.js', 'MongoDB'],
      bio: 'Aspiring full-stack developer looking for co-op opportunities.'
    });

    console.log("✅ Successfully seeded users with clean hashes.");
    console.log("🔑 Try logging in now with: password123");
    
    process.exit();
  } catch (error) {
    console.error("Critical Seeding Error:", error);
    process.exit(1);
  }
};

seedUsers();