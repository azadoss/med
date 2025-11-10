"use client";

import DocumentAnalysisResults from "@/components/analysis/document-analysis-results";
import { useCurrentUser } from "@/hooks/use-current-user";
import { DocumentAnalysis } from "@/interfaces/document.interface";
import { api } from "@/lib/api";
import { notFound, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PricingSection } from "@/components/pricing-section";
import { t } from "i18next";

interface IDocumentResultsProps {
  documentId: string;
}

export default function DocumentResults({ documentId }: IDocumentResultsProps) {
  const { user } = useCurrentUser();
  const [analysisResults, setAnalysisResults] = useState<DocumentAnalysis>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (user) {
      console.log("Current User Data:", user);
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

  const openUpgradeDialog = () => { setIsDialogOpen(true); };
  const closeUpgradeDialog = () => { setIsDialogOpen(false); };

  if (error) {
    return notFound();
  }

  // if (!analysisResults) {
  //   return <div>Loading...</div>;
  // }

  return (
    <>
      {loading || !analysisResults ? (
        <div className="flex h-[50vh] flex-col items-center justify-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent mb-4" />
          <p className="text-muted-foreground">{t("preparing")}</p>
        </div>
      ) : (
        <DocumentAnalysisResults
          documentId={documentId}
          analysisResults={analysisResults}
          isActive={user?.isPremium || false}
          onUpgrade={openUpgradeDialog}
        />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-4xl">
          <PricingSection />
        </DialogContent>
      </Dialog>
    </>
  );

  // return (
  //   <>
  //     <DocumentAnalysisResults
  //       documentId={documentId}
  //       analysisResults={analysisResults}
  //       isActive={user?.isPremium || false}
  //       onUpgrade={openUpgradeDialog} // Call openUpgradeDialog when the button is clicked
  //     />
  //     <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
  //       <DialogContent className="sm:max-w-4xl">
  //         <PricingSection />
  //       </DialogContent>
  //     </Dialog>
  //   </>
  // );
}