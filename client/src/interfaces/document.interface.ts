interface Concern {
  concern: string;
  explanation: string;
  concernLevel: "low" | "medium" | "high";
  _id: string;
}

interface Reassurance {
  reassurance: string;
  explanation: string;
  significance: "low" | "medium" | "high";
  _id: string;
}

interface RelevantMetric {
  metric: string;
  value: string;
  units: string;
}

export interface DocumentAnalysis {
  userId: string;
  documentText: string;
  concerns: Concern[];
  reassurances: Reassurance[];
  summary: string;
  recommendations: string[];
  keyFindings: string[];
  specificFindings: string;
  dataConsistency: string;
  pointsForClarifications: string;
  overallScore: number;
  relevantMetrics: RelevantMetric[];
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
