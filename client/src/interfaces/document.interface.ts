interface Concern {
  concern: string;
  explanation: string;
  severity: "low" | "medium" | "high";
  _id: string;
}

interface Reassurance {
  reassurance: string;
  explanation: string;
  impact: "low" | "medium" | "high";
  _id: string;
}

export interface DocumentAnalysis {
  userId: string;
  documentText: string;
  concerns: Concern[];
  reassurances: Reassurance[];
  summary: string;
  recommendations: string[];
  keyFindings: string[];
  dataConsistency: string;
  pointsForClarifications: string;
  overallScore: number;
  relevantMetrics: string[];
  docType: string;
  relevantTimeline: {
    description: string;
    details: string[];
  };
  version: number;
  language: string;
  aiModel: string;
  _id: string;
  createdAt: string;
  __v: number;
}
