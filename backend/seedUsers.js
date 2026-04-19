import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Student from './src/models/Student.js';
import Employer from './src/models/Employer.js';

dotenv.config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding users...");

    // Clear existing users to avoid duplicates
    await User.deleteMany({});
    await Student.deleteMany({});
    await Employer.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // 1. Create Admin
    await User.create({
      name: 'System Admin',
      email: 'admin@example.com',
      password_hash: hashedPassword,
      role: 'ADMIN'
    });

    // 2. Create Employer
    const employerUser = await User.create({
      name: 'Jane Doe',
      email: 'jane@techcorp.com',
      password_hash: hashedPassword,
      role: 'EMPLOYER'
    });

    await Employer.create({
      user: employerUser._id,
      companyName: 'TechCorp Solutions',
      industry: 'Software Engineering',
      location: 'Toronto, ON',
      contact_email: 'hiring@techcorp.com'
    });

    // 3. Create Student
    const studentUser = await User.create({
      name: 'John Smith',
      email: 'john@university.edu',
      password_hash: hashedPassword,
      role: 'STUDENT'
    });

    await Student.create({
      user: studentUser._id,
      fullName: 'John Smith',
      program: 'Computer Science',
      GPA: 3.9,
      skills: ['React', 'Node.js', 'MongoDB'],
      bio: 'Aspiring full-stack developer looking for co-op opportunities.'
    });

    console.log("✅ Seeded: Admin (admin@example.com), Employer (jane@techcorp.com), Student (john@university.edu)");
    console.log("🔑 Default Password for all: password123");
    
    process.exit();
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();