import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { uploadDocument, getMyDocuments, deleteDocument } from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "./uploads";
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    // saving with a timestamp to prevent name collisions
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|doc|docx/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only .pdf, .doc, and .docx files are allowed"));
  }
});

// All routes are protected
router.use(protect);

// Student only routes
router.post("/upload", authorize("STUDENT"), upload.single("file"), uploadDocument);
router.get("/me", authorize("STUDENT"), getMyDocuments);
router.delete("/:id", authorize("STUDENT"), deleteDocument);

export default router;