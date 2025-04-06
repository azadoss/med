"use client";

import DocumentAnalysisResults from "@/components/analysis/document-analysis-results";
import EmptyState from "@/components/analysis/empty-state";
import { useSubscription } from "@/hooks/use-subscription";
import { api } from "@/lib/api";
import stripePromise from "@/lib/stripe";
import { useDocumentStore } from "@/store/zustand";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

// Page no longer receives locale param
export default function DocumentResultsPage() {
  const analysisResults = useDocumentStore((state) => state.analysisrResults);
  const { t } = useTranslation()

  const {
    subscriptionStatus,
    isSubscriptionLoading,
    isSubscriptionError,
    setLoading,
  } = useSubscription();

  // if (!subscriptionStatus) {
  //   return <div>Loading...</div>; // TODO: Translate
  // }

  if (isSubscriptionLoading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
        <p className="text-muted-foreground">{t("loading.checkingSubscription")}</p>
      </div>
    );
  }

  if (!subscriptionStatus || isSubscriptionError) {
    return <div className="text-center text-destructive p-8">{t("error.subscriptionFetch")}</div>;
  }

  const isActive = subscriptionStatus.status === "active";

  const handleUpgrade = async () => {
    setLoading(true);
    if (!isActive) {
      try {
        const response = await api.get("/payments/create-checkout-session");
        const stripe = await stripePromise;
        await stripe?.redirectToCheckout({
          sessionId: response.data.sessionId,
        });
      } catch (error) {
        toast.error(t("error.checkoutSession"));
      } finally {
        setLoading(false);
      }
    } else {
      toast.error(t("error.alreadyPremium"));
    }
  };

  if (!analysisResults) {
    return (
      <EmptyState
        title={t("analysis.newAnalysis")}
        description={t("analysis.selectDocument")}
      />
    );
  }

  return (
    <DocumentAnalysisResults
      documentId={analysisResults._id}
      isActive={isActive}
      analysisResults={analysisResults}
      onUpgrade={handleUpgrade}
    />
  );
}
