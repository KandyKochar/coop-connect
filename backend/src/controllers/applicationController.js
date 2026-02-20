export const listApplications = (req, res) => {
    res.json([
        { id: 101, jobId: 1, studentName: "Demo Student", status: "SUBMITTED" },
        { id: 102, jobId: 2, studentName: "Sample Student", status: "INTERVIEW" },
    ]);
    };

    export const createApplicationPlaceholder = (req, res) => {
    res.status(201).json({
        message: "Create application (placeholder) - will save to MongoDB later",
        received: req.body,
    });
};