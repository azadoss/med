import { Request, Response } from "express";
import multer from "multer";
import { IUser } from "../models/user.model";
import redis from "../config/redis";
import {
  analyzeDocumentWithAI,
  detectDocumentType,
  extractTextFromFile, // Updated import
} from "../services/ai.services";
import DocumentAnalysisSchema, {
  IDocumentAnalysis,
} from "../models/document.model";
import mongoose, { FilterQuery } from "mongoose";
import { isValidMongoId } from "../utils/mongoUtils";
import mime from "mime-types"; // Import mime-types
import { S } from "@upstash/redis/zmscore-BdNsMd17";

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    // Allow all file types
    cb(null, true);
  },
}).single("document");

export const uploadMiddleware = upload;

export const detectAndConfirmDocumentType = async (
  req: Request,
  res: Response
) => {
  const user = req.user as IUser;

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  try {
    const fileKey = `file:${user._id}:${Date.now()}`;
    await redis.set(fileKey, req.file.buffer);
    await redis.expire(fileKey, 3600); // 1 hour

    const fileType = req.file.mimetype;
    const fileName = req.file.originalname;

    const extractedText = await extractTextFromFile(fileKey, fileType, fileName); // Updated call

    const detectedType = await detectDocumentType(extractedText as string);

    await redis.del(fileKey);

    res.json({ detectedType });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to detect document type" });
  }
};

export const analyzeDocument = async (req: Request, res: Response) => {
  const user = req.user as IUser;
  const { docType } = req.body;

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  if (!docType) {
    return res.status(400).json({ error: "No document type provided" });
  }

  try {
    const fileKey = `file:${user._id}:${Date.now()}`;
    await redis.set(fileKey, req.file.buffer);
    await redis.expire(fileKey, 3600); // 1 hour

    const fileType = req.file.mimetype;
    const fileName = req.file.originalname;

    const extractedText = await extractTextFromFile(fileKey, fileType, fileName); // Updated call

    let analysis;

    if (user.isPremium) {
      analysis = await analyzeDocumentWithAI(extractedText as string, "premium", docType);
    } else {
      analysis = await analyzeDocumentWithAI(extractedText as string, "free", docType);
    }

    if (!analysis.summary || !analysis.concerns || !analysis.reassurances) {
      throw new Error("Failed to analyze document");
    }

    const savedAnalysis = await DocumentAnalysisSchema.create({
      userId: user._id,
      documentText: extractedText,
      docType,
      ...(analysis as Partial<IDocumentAnalysis>),
      language: "",
      aiModel: "gemini-2.0-flash",
    });

    res.json(savedAnalysis);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to analyze document" });
  }
};

export const getUserDocuments = async (req: Request, res: Response) => {
  const user = req.user as IUser;

  try {
    interface QueryType {
      userId: mongoose.Types.ObjectId;
    }

    const query: QueryType = { userId: user._id as mongoose.Types.ObjectId };
    const documents = await DocumentAnalysisSchema.find(
      query as FilterQuery<IDocumentAnalysis>
    ).sort({ createdAt: -1 });

    res.json(documents);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to get documents" });
  }
};

export const getDocumentByID = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as IUser;

  if (!isValidMongoId(id)) {
    return res.status(400).json({ error: "Invalid document ID" });
  }

  try {
    const cachedDocuments = await redis.get(`document:${id}`);
    if (cachedDocuments) {
      return res.json(cachedDocuments);
    }

    // if not in cache, get from db
    const document = await DocumentAnalysisSchema.findOne({
      _id: id,
      userId: user._id,
    });

    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }

    // Cache the results for future requests
    await redis.set(`document:${id}`, document, { ex: 3600 }); // 1 hour

    res.json(document);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get document" });
  }
};