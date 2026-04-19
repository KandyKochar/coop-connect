@echo off
echo 🚀 Starting Data Seeding Process...

cd backend

echo 👤 Seeding Users (Admin, Employer, Student)...
node seedUsers.js

echo 💼 Seeding Job Postings...
node seedJobs.js

echo 🎉 All data seeded successfully! 
echo You can now log in with:
echo Admin: admin@example.com / password123
echo Employer: jane@techcorp.com / password123
echo Student: john@university.edu / password123
pause