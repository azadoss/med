import redis from "../config/redis";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getDocument } from "pdfjs-dist";
import mammoth from "mammoth";
import * as xlsx from "xlsx";
import csvParser from "csv-parser";
import * as stream from "stream";
import * as fs from "fs";
import * as path from "path";
import { google } from "googleapis";
import * as tesseract from "node-tesseract-ocr";

const AI_MODEL = "gemini-2.0-flash";
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const aiModel = genAI.getGenerativeModel({ model: AI_MODEL });

// Google Drive API setup
const drive = google.drive({
  version: "v3",
  auth: process.env.GOOGLE_API_KEY, // Replace with your Google API key
});

export const extractTextFromFile = async (
  fileKey: string,
  fileType: string,
  fileName?: string
) => {
  try {
    const fileData = await redis.get(fileKey);
    if (!fileData) {
      throw new Error("File not found");
    }

    let fileBuffer: Uint8Array;
    if (Buffer.isBuffer(fileData)) {
      fileBuffer = new Uint8Array(fileData);
    } else if (typeof fileData === "object" && fileData !== null) {
      const bufferData = fileData as { type?: string; data?: number[] };
      if (bufferData.type === "Buffer" && Array.isArray(bufferData.data)) {
        fileBuffer = new Uint8Array(bufferData.data);
      } else {
        throw new Error("Invalid file data");
      }
    } else {
      throw new Error("Invalid file data");
    }

    if (fileType === "application/pdf") {
      // Convert Uint8Array to Buffer
      const buffer = Buffer.from(fileBuffer);
      const pdf = await getDocument({ data: fileBuffer }).promise;
      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item: any) => item.str).join(" ") + "\n";
      }
      return text;
    } else if (
      fileType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      fileType === "application/msword"
    ) {
      const buffer = Buffer.from(fileBuffer);
      const result = await mammoth.extractRawText({ buffer: buffer });
      return result.value;
    } else if (
      fileType === "application/vnd.ms-excel" ||
      fileType ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ) {
      const workbook = xlsx.read(fileBuffer);
      let text = "";
      workbook.SheetNames.forEach((sheetName) => {
        const sheet = workbook.Sheets[sheetName];
        text += xlsx.utils.sheet_to_csv(sheet) + "\n";
      });
      return text;
    } else if (fileType === "text/plain") {
      return new TextDecoder().decode(fileBuffer);
    } else if (
      fileType === "application/vnd.google-apps.document" ||
      fileType === "application/vnd.google-apps.spreadsheet"
    ) {
      if (!fileName) throw new Error("Google files require filename");
      const fileId = fileName.split("/").pop();
      if (!fileId) throw new Error("Could not extract file ID");
      const response = await drive.files.export({
        fileId: fileId,
        mimeType:
          fileType === "application/vnd.google-apps.document"
            ? "text/plain"
            : "text/csv",
      });
      return response.data;
    } else if (fileType === "text/csv") {
      return new Promise((resolve, reject) => {
        let text = "";
        const bufferStream = new stream.Readable();
        bufferStream.push(fileBuffer);
        bufferStream.push(null);

        bufferStream
          .pipe(csvParser())
          .on("data", (row) => {
            text += Object.values(row).join(",") + "\n";
          })
          .on("end", () => {
            resolve(text);
          })
          .on("error", (err) => {
            reject(err);
          });
      });
    } else if (fileType === "image/png" || fileType === "image/jpeg") {
      const options = {
        lang: "eng",
        oem: 1,
        psm: 3,
      };

      // Convert Uint8Array to Buffer
      const buffer = Buffer.from(fileBuffer);
      return tesseract.recognize(buffer, options);
    } else {
      throw new Error(`Unsupported file type: ${fileType}`);
    }
  } catch (error) {
    console.error(error);
    throw new Error(`Failed to extract text. ${error}`);
  }
};

export const detectDocumentType = async (
  documentText: string
): Promise<string> => {
  const prompt = `
    Analyze the following file document and determine the type of document it is.
    Provide only the document type as a single string (e.g., "Blood Tests", "Lipid Panel", "Blood Glucose Tests", "Genetic Tests", etc.).
    Do not include any additional explanation or text.

    Document text:
    ${documentText.substring(0, 2000)}
  `;

  const results = await aiModel.generateContent(prompt);
  const response = results.response;
  return response.text().trim();
};

export const analyzeDocumentWithAI = async (
  documentText: string,
  tier: "free" | "premium",
  docType: string
) => {
  let prompt;
  if (tier === "premium") {
    prompt = `
    Analyze the following medical data (${docType}, e.g., patient symptoms, lab results, imaging report summary, clinical notes) and provide in the language of the text (if Kazakh mixed with Russian then it's Russian):

    1.  Potential Health Concerns or Concerns: A list of at least 5 potential health concerns, adverse findings, or areas of concern indicated by the data. Include a brief explanation and an estimated level of concern (Low, Medium, High) based *only* on the provided information.
    2.  Positive or Reassuring Findings: A list of any positive indicators, normal results, or findings that might be considered reassuring based on the data. Include a brief explanation and their potential significance (Low, Medium, High).
    3.  Comprehensive Summary: A concise summary of the provided medical data, highlighting key information points.
    4.  Potential Next Steps or Investigations: A list of potential follow-up actions, tests, or investigations that a healthcare professional *might* consider based on the analysis. These are *not* recommendations, but possibilities derived from the data.
    5.  Key Findings and Abnormalities: A list identifying the most critical data points, abnormal results, or significant observations within the provided information.
    6.  Data Consistency and Completeness: An assessment of the provided data's apparent consistency and completeness. Note any obvious gaps, contradictions, or ambiguities.
    7.  Points for Clarification or Follow-up: A list of specific questions or points that might require clarification from the patient or referring physician, or areas needing further detail.
    8.  Relevant Timeline or Duration: Summarize any information related to the duration of symptoms, onset of condition, or relevant medical history timelines, if present in the data.
    9.  Differential Diagnoses Considerations: Based *only* on the provided data, list potential conditions or diagnoses that a healthcare professional *might* consider (differential diagnoses). This is purely informational based on pattern matching and not an actual diagnosis.
    10. Relevant Biomarkers or Metrics: List any specific biomarkers, vital signs, or quantitative measurements mentioned in the data, along with their values if provided.
    11. Context-Specific Findings: Summarize findings particularly relevant to the type of data provided (e.g., specific EKG interpretations, key values from blood work, specific observations from imaging).
    12. Overall Assessment Impression: Provide a general impression based *solely* on the data analysis with score from 1 to 100, with 100 being the highest. (e.g., "Data suggests need for urgent review," "Findings appear stable but require monitoring," "Data indicates multiple areas needing investigation"). 
    
    Format your response as a JSON object with the following structure:
    {
      "analysisDisclaimer": "IMPORTANT: This analysis is based solely on the provided data and is NOT medical advice. All findings require professional medical interpretation.",
      "concerns": [{"concern": "Potential concern/concern description", "explanation": "Brief explanation based on data", "concernLevel": "Low|Medium|High"}],
      "reassurances": [{"reassurance": "explanation": "Brief explanation based on data", "significance": "Low|Medium|High"}],
      "summary": "Concise summary of the provided medical data.",
      "recommendations": [
        "Potential test or action 1",
        "Potential test or action 2",
        ...],
      "keyFindings": ["Key finding/abnormality 1", "Key finding/abnormality 2",...],
      "dataConsistency": "Assessment of data consistency and completeness (e.g., "Data appears consistent but lacks [specific detail]', 'Contradictory information noted regarding [X]").",
      "pointsForClarifications": [
        "Question or point needing clarification 1",
        "Question or point needing clarification 2",
        ...],
      "relevantTimeline": {
        "Summary of timeline/duration information, if available.",
          "differentialDiagnosesConsiderations": [
          "Potential condition 1 (based on data patterns)",
          "Potential condition 2 (based on data patterns)",
          ...]
      },
      "overallScore": "Overall score from 1 to 100",
      "relevantMetrics": [{"metric": "Biomarker/Metric Name", "value": "Value/Result", "units": "Units (if provided)"},
    ...],
      "specificFindings": "Summary of findings specific to the data type (e.g., "Lab results show elevated [Marker X]", "Imaging notes [Observation Y]")."
    }
      `;
  } else {
    prompt = `
    Analyze the following medical data (${docType}, e.g., patient symptoms, lab results, imaging report summary, clinical notes) and provide in the language of the text:

    1.  Potential Health Concerns or Concerns: A list of at least 5 potential health concerns, adverse findings, or areas of concern indicated by the data. Include a brief explanation and an estimated level of concern (Low, Medium, High) based *only* on the provided information.
    2.  Positive or Reassuring Findings: A list of any positive indicators, normal results, or findings that might be considered reassuring based on the data. Include a brief explanation and their potential significance (Low, Medium, High).
    3.  Comprehensive Summary: A concise summary of the provided medical data, highlighting key information points.
    4.  Overall Assessment Impression: Provide a general impression based *solely* on the data analysis with score from 1 to 100, with 100 being the highest. (e.g., "Data suggests need for urgent review," "Findings appear stable but require monitoring," "Data indicates multiple areas needing investigation")

     {
      "concerns": [{"concern": "Concern description", "explanation": "Brief explanation"}],
      "reassurances": [{"reassurance": "Reassurance description", "explanation": "Brief explanation"}],
      "summary": "Brief summary of the document",
      "overallScore": "Overall score from 1 to 100"
    }
`;
  }

  prompt += `
    Important: Provide only the JSON object in your response, without any additional text or formatting. 
    
    
    Document text:
    ${documentText}
    `;

  const results = await aiModel.generateContent(prompt);
  const response = await results.response;
  let text = response.text();

  // remove any markdown formatting
  text = text.replace(/```json\n?|\n?```/g, "").trim();

  try {
    // Attempt to fix common JSON errors
    text = text.replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3'); // Ensure all keys are quoted
    text = text.replace(/:\s*"([^"]*)"([^,}\]])/g, ': "$1"$2'); // Ensure all string values are properly quoted
    text = text.replace(/,\s*}/g, "}"); // Remove trailing commas

    const analysis = JSON.parse(text);
    return analysis;
  } catch (error) {
    console.log("Error parsing JSON:", error);
  }

  interface IConcern {
    concern: string;
    explanation: string;
  }

  interface IReassurance {
    reassurance: string;
    explanation: string;
  }

  interface FallbackAnalysis {
    concerns: IConcern[];
    reassurances: IReassurance[];
    summary: string;
  }

  const fallbackAnalysis: FallbackAnalysis = {
    concerns: [],
    reassurances: [],
    summary: "Error analyzing document",
  };

  // Extract concerns
  const concernsMatch = text.match(/"concerns"\s*:\s*\[([\s\S]*?)\]/);
  if (concernsMatch) {
    fallbackAnalysis.concerns = concernsMatch[1].split("},").map((concern) => {
      const concernMatch = concern.match(/"concern"\s*:\s*"([^"]*)"/);
      const explanationMatch = concern.match(/"explanation"\s*:\s*"([^"]*)"/);
      return {
        concern: concernMatch ? concernMatch[1] : "Unknown",
        explanation: explanationMatch ? explanationMatch[1] : "Unknown",
      };
    });
  }

  //Extact reassurances
  const reassurancesMatch = text.match(/"reassurances"\s*:\s*\[([\s\S]*?)\]/);
  if (reassurancesMatch) {
    fallbackAnalysis.reassurances = reassurancesMatch[1]
      .split("},")
      .map((reassurance) => {
        const reassuranceMatch = reassurance.match(
          /"reassurance"\s*:\s*"([^"]*)"/
        );
        const explanationMatch = reassurance.match(
          /"explanation"\s*:\s*"([^"]*)"/
        );
        return {
          reassurance: reassuranceMatch ? reassuranceMatch[1] : "Unknown",
          explanation: explanationMatch ? explanationMatch[1] : "Unknown",
        };
      });
  }

  // Extract summary
  const summaryMatch = text.match(/"summary"\s*:\s*"([^"]*)"/);
  if (summaryMatch) {
    fallbackAnalysis.summary = summaryMatch[1];
  }

  return fallbackAnalysis;
};
