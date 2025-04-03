import express from "express";
import { isAuthenticated } from "../middleware/auth";
import {
  analyzeDocument,
  detectAndConfirmDocumentType,
  getDocumentByID,
  getUserDocuments,
  uploadMiddleware,
} from "../controllers/document.controller";
import { handleErrors } from "../middleware/errors";

const router = express.Router();

router.post(
  "/detect-type",
  isAuthenticated,
  uploadMiddleware,
  handleErrors(detectAndConfirmDocumentType)
);

router.post(
  "/analyze",
  isAuthenticated,
  uploadMiddleware,
  handleErrors(analyzeDocument)
);

router.get("/user-documents", isAuthenticated, handleErrors(getUserDocuments));
router.get("/document/:id", isAuthenticated, handleErrors(getDocumentByID));

export default router;
