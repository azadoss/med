"use client";

import DocumentAnalysisResults from "@/components/analysis/document-analysis-results";
import EmptyState from "@/components/analysis/empty-state";
import { useSubscription } from "@/hooks/use-subscription";
import { api } from "@/lib/api";
import stripePromise from "@/lib/stripe";
import { useDocumentStore } from "@/store/zustand";
import { toast } from "sonner";

// Page no longer receives locale param
export default function DocumentResultsPage() {
  const analysisResults = useDocumentStore((state) => state.analysisrResults);

  const {
    subscriptionStatus,
    isSubscriptionLoading,
    isSubscriptionError,
    setLoading,
  } = useSubscription();

  if (!subscriptionStatus) {
    return <div>Loading...</div>; // TODO: Translate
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
        toast.error("Please try again or login to your account"); // TODO: Translate
      } finally {
        setLoading(false);
      }
    } else {
      toast.error("You are already a premium member"); // TODO: Translate
    }
  };

  if (!analysisResults) {
    // TODO: Translate title/description
    return <EmptyState title="No Analysis" description="Please try again" />;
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
