import Document from "../models/Document.js";
import Student from "../models/Student.js";
import fs from "fs";
import path from "path";

// Upload a new document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Find the student profile for this user
    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    const newDoc = new Document({
      student: student._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
    });

    await newDoc.save();

    res.status(201).json({
      message: "Document uploaded successfully",
      document: newDoc
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Error uploading document" });
  }
};

// Get all documents for the current student
export const getMyDocuments = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    const docs = await Document.find({ student: student._id }).sort({ uploadedAt: -1 });
    res.status(200).json(docs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching documents" });
  }
};

// Delete a document
export const deleteDocument = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Document.findById(id);

    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Security check: only the owner can delete
    const student = await Student.findOne({ user: req.user.id });
    if (doc.student.toString() !== student._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this document" });
    }

    // Delete physical file
    if (fs.existsSync(doc.filePath)) {
      fs.unlinkSync(doc.filePath);
    }

    await Document.findByIdAndDelete(id);
    res.status(200).json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting document" });
  }
};