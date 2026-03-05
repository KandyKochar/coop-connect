export const listApplications = (req, res) => {
    res.json([
        { id: 101, jobId: 1, studentName: "Mark", status: "SUBMITTED" },
        { id: 102, jobId: 2, studentName: "Yushi", status: "INTERVIEW" },
    ]);
    };

    export const createApplicationPlaceholder = (req, res) => {
    res.status(201).json({
        message: "Create application placeholder",
        received: req.body,
    });
};