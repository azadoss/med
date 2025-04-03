"use client";

import DocumentAnalysisResults from "@/components/analysis/document-analysis-results";
import { useCurrentUser } from "@/hooks/use-current-user";
import { DocumentAnalysis } from "@/interfaces/document.interface";
import { api } from "@/lib/api";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";

interface IDocumentResultsProps {
  documentId: string;
}

export default function DocumentResults({ documentId }: IDocumentResultsProps) {
  const { user } = useCurrentUser();
  const [analysisResults, setAnalysisResults] = useState<DocumentAnalysis>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      fetchAnalysisResults(documentId);
    }
  }, [user]);

  const fetchAnalysisResults = async (id: string) => {
    try {
      setLoading(true);
      const response = await api.get(`/documents/document/${id}`);
      setAnalysisResults(response.data);
      console.log(response.data);
      setError(false);
    } catch (error) {
      console.error(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return notFound();
  }

  if (!analysisResults) {
    return <div>Loading...</div>;
  }

  return (
    <DocumentAnalysisResults
      documentId={documentId}
      analysisResults={analysisResults}
      isActive={true}
      onUpgrade={function (): void {
        throw new Error("Function not implemented.");
      }}
    />
  );
}
