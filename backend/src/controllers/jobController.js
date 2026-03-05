export const listJobs = (req, res) => {
    res.json([
        {
        job_id: "job_1",
        company_id: "company_1",
        title: "Junior Full-Stack Intern",
        job_type: "SOFTWARE",
        requirements: ["React", "API Design"],
        description: "Develop Full-Stack Node.js applications with React",
        positions_available: 2,
        deadline: "2026-04-12T09:00:00.000Z",
        status: "ACTIVE"
        }
    ]);
};

export const createJobPlaceholder = (req, res) => {
    res.status(201).json({
        message: "Job created (placeholder)",
        received: req.body
    });
};