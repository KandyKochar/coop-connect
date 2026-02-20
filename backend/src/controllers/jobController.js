export const listJobs = (req, res) => {
    res.json([
        { id: 1, title: "Frontend Developer Intern", status: "OPEN", company: "Demo Company" },
        { id: 2, title: "Backend Developer Intern", status: "OPEN", company: "Sample Inc." },
    ]);
    };

    export const createJobPlaceholder = (req, res) => {
    res.status(201).json({
        message: "Create job (placeholder) - will save to MongoDB later",
        received: req.body,
    });
};