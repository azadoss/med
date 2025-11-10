// src/controllers/document.controller.ts
import { Request, Response } from "express";
import multer from "multer";
import { IUser } from "../models/user.model";
import redis from "../config/redis";
import { analyzeDocumentWithAI, detectDocumentType, extractTextFromFile } from "../services/ai.services";
import DocumentAnalysisSchema, { IDocumentAnalysis } from "../models/document.model";
import mongoose from "mongoose";
import { isValidMongoId } from "../utils/mongoUtils";
import mime from "mime-types";

// Configure multer to accept multiple files (up to 5 pages of one document)
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    cb(null, true);
  },
}).array("document", 5);

export const uploadMiddleware = upload;

/**
 * Helper function to extract text from a single file.
 * This function saves the file to Redis temporarily, extracts its text,
 * then cleans up the cached file.
 */
const extractTextForFile = async (user: IUser, file: Express.Multer.File): Promise<string> => {
  const fileKey = `file:${user._id}:${Date.now()}:${file.originalname}`;
  await redis.set(fileKey, file.buffer);
  await redis.expire(fileKey, 3600); // Cache for 1 hour
  const extractedText = await extractTextFromFile(fileKey, file.mimetype, file.originalname);
  await redis.del(fileKey);
  return extractedText as string;
};

/**
 * Endpoint: Detect and confirm document type.
 * Processes multiple pages uploaded as separate files,
 * extracts their text, concatenates them, and runs type detection.
 */
export const detectAndConfirmDocumentType = async (req: Request, res: Response) => {
  const user = req.user as IUser;
  const uploadedFiles = req.files as Express.Multer.File[];

  if (!uploadedFiles || uploadedFiles.length === 0) {
    return res.status(400).json({ error: "No files uploaded" });
  }

  try {
    // Extract text from each file (each page)
    const extractedTexts = await Promise.all(
      uploadedFiles.map(file => extractTextForFile(user, file))
    );

    // Combine all page texts into a single document text
    const combinedText = extractedTexts.join("\n");

    // Use the combined text to detect document type
    const detectedType = await detectDocumentType(combinedText);
    res.json({ detectedType });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to detect document type" });
  }
};

/**
 * Endpoint: Analyze a multi-page document.
 * Extracts text from all pages, concatenates them,
 * and runs analysis on the entire document.
 */
export const analyzeDocument = async (req: Request, res: Response) => {
  const user = req.user as IUser;
  const { docType } = req.body;
  const uploadedFiles = req.files as Express.Multer.File[];

  if (!uploadedFiles || uploadedFiles.length === 0) {
    return res.status(400).json({ error: "No files uploaded" });
  }
  if (!docType) {
    return res.status(400).json({ error: "No document type provided" });
  }

  try {
    // Extract text from each page
    const extractedTexts = await Promise.all(
      uploadedFiles.map(file => extractTextForFile(user, file))
    );

    // Combine the extracted texts into one full document text
    const combinedText = extractedTexts.join("\n");

    // Run analysis on the combined text based on user tier
    let analysis;
    if (user.isPremium) {
      analysis = await analyzeDocumentWithAI(combinedText, "premium", docType);
    } else {
      analysis = await analyzeDocumentWithAI(combinedText, "free", docType);
    }

    // Basic validation on the analysis result
    if (!analysis.summary || !analysis.concerns || !analysis.reassurances) {
      throw new Error("Failed to analyze document");
    }

    // Save the combined analysis result to your database
    const savedAnalysis = await DocumentAnalysisSchema.create({
      userId: user._id,
      documentText: combinedText,
      docType,
      ...(analysis as Partial<IDocumentAnalysis>),
      language: "",
      aiModel: "gemini-2.0-flash-thinking-exp-01-21",
    });

    res.json(savedAnalysis);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to analyze document" });
  }
};

/**
 * Endpoint: Get all documents for the logged in user.
 */
export const getUserDocuments = async (req: Request, res: Response) => {
  const user = req.user as IUser;
  try {
    const query = { userId: user._id } as { userId: mongoose.Types.ObjectId };
    const documents = await DocumentAnalysisSchema.find(query).sort({ createdAt: -1 });
    res.json(documents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get documents" });
  }
};

/**
 * Endpoint: Get a single document by ID.
 */
export const getDocumentByID = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as IUser;

  if (!isValidMongoId(id)) {
    return res.status(400).json({ error: "Invalid document ID" });
  }

  try {
    const cachedDocument = await redis.get(`document:${id}`);
    if (cachedDocument) {
      return res.json(cachedDocument);
    }

    // If not cached, retrieve from the database
    const document = await DocumentAnalysisSchema.findOne({ _id: id, userId: user._id });
    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }

    // Cache the document for 1 hour
    await redis.set(`document:${id}`, document, { ex: 3600 });
    res.json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get document" });
  }
};
