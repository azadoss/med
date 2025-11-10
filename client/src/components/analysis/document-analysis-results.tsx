import { DocumentAnalysis } from "@/interfaces/document.interface";
import { ReactNode, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import OverallScoreChart from "./chart";
import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../ui/accordion";
import { useTranslation } from "react-i18next";

interface IDocumentAnalysisResultsProps {
  analysisResults: DocumentAnalysis;
  isActive: boolean;
  documentId: string;
  onUpgrade: () => void;
}

export default function DocumentAnalysisResults({
  analysisResults,
  isActive,
  onUpgrade,
}: IDocumentAnalysisResultsProps) {
  const { t } = useTranslation("analysis");
  const [openSections, setOpenSections] = useState<string[]>([
    "concerns",
    "reassurances",
    "details",
  ]);

  const getConcernColor = (concernLevel: string) => {
    // Handle potential null/undefined input before calling toLowerCase
  const level = concernLevel ? concernLevel.toLowerCase() : "";
    switch (level) {
      case "high":
        return "bg-red-100 text-red-800 text-xs font-medium round-full hover:red-100";
      case "medium":
        return "bg-yellow-100 text-yellow-800 text-xs font-medium round-full hover:bg-yellow-100";
      case "low":
        return "bg-green-100 text-green-800 text-xs font-medium round-full hover:bg-green-100";
        default:
          // Optional: Log unexpected values for easier debugging
          if (concernLevel && concernLevel !== "") {
             console.warn(`Unexpected concern/significance level: ${concernLevel}`);
          }
          return "bg-gray-100 text-gray-800";
    }
  };

  const renderAnalysisItems = (
    items: Array<{
      concern?: string;
      reassurance?: string;
      explanation?: string;
      concernLevel?: string;
      significance?: string;
    }>,
    type: "concerns" | "reassurances"
  ) => {
    const displayItems = isActive ? items : items.slice(0, 3);
    const fakeItem = {
      concern: "Hidden Concern",
      reassurance: "Hidden Reassurance",
      explanation: "Hidden Explanation",
      concernLevel: "low",
      significance: "low",
    };

    return (
      <ul className="space-y-4">
      {displayItems.map((item, index) => {
        // You can still calculate the level if needed elsewhere, or remove if not
        const level = item.concernLevel || item.significance || "low";

        return (
          <motion.li
            className="border rounded-lg p-4"
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-lg">
                {type === "concerns" ? item.concern : item.reassurance}
              </span>
              {/* Only render the Badge if the type is "concerns" */}
              {type === "concerns" && (
                <Badge className={getConcernColor(level)}>
                  {/* Use level variable or recalculate based on what concern uses */}
                  {(item.concernLevel || item.significance)?.toUpperCase()}
                </Badge>
              )}
            </div>
            <p className="mt-2 text-gray-700">{item.explanation}</p>
          </motion.li>
        );
      })}

        {!isActive && items.length > 3 && (
          <motion.li
            className="border rounded-lg p-4 blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: displayItems.length * 0.1 }}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-lg">
                {type === "concerns" ? fakeItem.concern : fakeItem.reassurance}
              </span>
              <Badge className={getConcernColor("low")}>
                {fakeItem.concernLevel.toUpperCase()}
              </Badge>
            </div>
          </motion.li>
        )}
      </ul>
    );
  };

  const renderPremiumContent = (content: ReactNode, upgradeText: string) => {
    if (isActive) return content;

    return (
      <div className="relative">
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-4">
          <p className="text-center text-gray-600">{upgradeText}</p>
          <Button onClick={onUpgrade}>
            {t("upgrade_to_premium", "Upgrade to Premium")}
          </Button>
        </div>
        <div className="opacity-50">{content}</div>
      </div>
    );
  };

  return (
    <div className="container mx-auto space-y-6 max-w-5xl">
      <Card className="border-none shadow-none">
        <CardHeader>
          <CardTitle>{t("analysis.results", "Analysis Results")}</CardTitle>
          <CardDescription>
            {t("analysis.description", "Get insights from your documents.")}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6 border rounded-lg shadow-sm mt-8">
          <Card className="border-none shadow-none py-6">
            <CardHeader>
              <CardTitle>{t("analysis.summary", "Short Summary")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-md leading-relaxed">
                {analysisResults.summary}
              </p>
            </CardContent>
          </Card>

          <div className="flex justify-center py-6">
            <OverallScoreChart
              overallScore={analysisResults.overallScore}
              docType={analysisResults.docType}
              createdAt={analysisResults.createdAt}
            />
          </div>
        </CardContent>
      </Card>

      <Accordion
        type="multiple"
        value={openSections}
        onValueChange={setOpenSections}
        className="space-y-4"
      >
        <AccordionItem value="concerns" className="border rounded-lg shadow-sm">
          <AccordionTrigger className="p-4 hover:no-underline">
            <h3 className="text-xl font-semibold">
              {t("analysis.concerns", "Key Concerns")}
            </h3>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            {renderAnalysisItems(analysisResults.concerns, "concerns")}
            {!isActive && (
              <p className="mt-4 text-center text-sm text-gray-500">
                {t("premium.upgradeToSeeAll", "Upgrade to Premium to see all")}{" "}
                {analysisResults.concerns.length} {t("concerns", "concerns")}
              </p>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem
          value="reassurances"
          className="border rounded-lg shadow-sm"
        >
          <AccordionTrigger className="p-4 hover:no-underline">
            <h3 className="text-xl font-semibold">
              {t("analysis.reassurance", "Positive Reassurance")}
            </h3>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            {renderAnalysisItems(analysisResults.reassurances, "reassurances")}
            {!isActive && (
              <p className="mt-4 text-center text-sm text-gray-500">
                {t("premium.upgradeToSeeAll", "Upgrade to Premium to see all")}{" "}
                {analysisResults.reassurances.length}{" "}
                {t("reassurances", "reassurances")}
              </p>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="details" className="border rounded-lg shadow-sm">
          <AccordionTrigger className="p-4 hover:no-underline">
            <h3 className="text-xl font-semibold">
              {t("analysis.detailedAnalysis", "Detailed Analysis")}
            </h3>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            {renderPremiumContent(
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle>
                      {t("analysis.keyFindings", "Key Findings")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysisResults.keyFindings?.map((finding, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {finding}
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle>
                      {t("analysis.specificFindings", "Specific Findings")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysisResults.specificFindings}
                  </CardContent>
                </Card>

                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle>
                      {t("analysis.relevantMetrics", "Relevant Metrics")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysisResults.relevantMetrics?.map(
                      (metricObj, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="flex flex-col">
                            <span className="font-semibold">
                              {metricObj.metric}
                            </span>
                            <span>
                              {metricObj.value} {metricObj.units}
                            </span>
                          </div>
                        </motion.div>
                      )
                    )}
                  </CardContent>
                </Card>

                <Card className="border shadow-sm">
                  <CardHeader>
                    <CardTitle>
                      {t("analysis.recommendations", "Recommendations")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysisResults.recommendations?.map(
                      (recommendation, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          {recommendation}
                        </motion.div>
                      )
                    )}
                  </CardContent>
                </Card>
              </div>,
              t(
                "premium.upgradeToViewDetailedAnalysis",
                "Upgrade to view detailed analysis and recommendations"
              )
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle>
            {t("analysis.considerations", "Considerations")}
          </CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4 p-6">
          <div className="mb-6">
            <h3 className="font-semibold mb-2">
              {t("analysis.pointsOfClarification", "Points for Clarification")}
            </h3>
            <p>{analysisResults.pointsForClarifications}</p>
          </div>
          <div className="mb-6">
            <h3 className="font-semibold mb-2">
              {t("analysis.dataConsistency", "Data Consistency")}
            </h3>
            <p>{analysisResults.dataConsistency}</p>
          </div>
          <div className="mb-6">
            <h3 className="font-semibold mb-2">{t("analysis.individualNeeds", "Individual Needs")}</h3>
            {/* <p>{analysisResults.dataConsistency}</p> */}
          </div>
          <div className="mb-6">
            <h3 className="font-semibold mb-2">{t("analysis.potentialInteractions", "Potential Interactions")}</h3>
            {/* <p>{analysisResults.dataConsistency}</p> */}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
