import mongoose, { Schema } from "mongoose";
import { IUser } from "./user.model";

interface IConcern {
  concern: string;
  explanation: string;
  concernLevel: "low" | "medium" | "high";
}

interface IReassurance {
  reassurance: string;
  explanation: string;
  significance: "low" | "medium" | "high";
}

interface IRelevantMetric {
  metric: string;
  value: string;
  units: string;
}

export interface IDocumentAnalysis extends Document {
  userId: IUser["_id"];
  documentText: string;
  concerns: IConcern[];
  reassurances: IReassurance[];
  summary: string;
  recommendations: string[];
  keyFindings: string[];
  specificFindings: string[];
  dataConsistency: string;
  pointsForClarifications: string[];
  overallScore: number;
  relevantMetrics: IRelevantMetric[];
  createdAt: Date;
  version: number;
  userFeedback: {
    rating: number;
    comments: string;
  };
  customFields: { [key: string]: string };
  expirationDate: Date;
  language: string;
  aiModel: string;
  docType: string;
  relevantTimeline?: {
    description: string;
    details: string[];
  };
  //   projectId: IProject["_id"];
}

const DocumentAnalysisSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  documentText: { type: String, required: true },
  concerns: [{ concern: String, explanation: String, concernLevel: String }],
  reassurances: [{ reassurance: String, explanation: String, significance: String }],
  summary: { type: String, required: true },
  recommendations: [{ type: String }],
  keyFindings: [{ type: String }],
  specificFindings: { type: String },
  dataConsistency: { type: String },
  pointsForClarifications: [{ type: String }],
  overallScore: { type: Number, min: 0, max: 100 },
  relevantMetrics: [{
    metric: { type: String },
    value: { type: String },
    units: { type: String }
  }],
  createdAt: { type: Date, default: Date.now },
  version: { type: Number, default: 1 },
  userFeedback: {
    rating: { type: Number, min: 1, max: 5 },
    comments: String,
  },
  customFields: { type: Map, of: String },
  expirationDate: { type: Date, required: false },
  language: { type: String, default: "" },
  aiModel: { type: String, default: "" },
  docType: { type: String, required: true },
  relevantTimeline: {
    description: String,
    details: [String],
  },
  //   projectId: { type: Schema.Types.ObjectId, ref: "Project", required: true },
});

export default mongoose.model<IDocumentAnalysis>(
  "DocumentAnalysis",
  DocumentAnalysisSchema
);
