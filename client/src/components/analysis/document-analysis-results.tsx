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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Accordion, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { AccordionContent } from "@radix-ui/react-accordion";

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
  const [activeTab, setActiveTab] = useState("concerns");

  if (!analysisResults) {
    return <div>No results</div>;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
    }
  };

  const renderConcernsAndReassurances = (
    items: Array<{
      concern?: string;
      reassurance?: string;
      explanation?: string;
      severity?: string;
      impact?: string;
    }>,
    type: "concerns" | "reassurances"
  ) => {
    const displayItems = isActive ? items : items.slice(0, 3);
    const fakeItems = {
      concern: type === "concerns" ? "Hidden Concern" : undefined,
      reassurance: type === "reassurances" ? "Hidden Reassurance" : undefined,
      explanation: "Hidden Explanation",
      severity: "low",
      impact: "low",
    };

    return (
      <ul className="space-y-4">
        {displayItems.map((item, index) => (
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
              {(item.severity || item.impact) && (
                <Badge
                  className={
                    type === "concerns"
                      ? getSeverityColor(item.severity!)
                      : getImpactColor(item.impact!)
                  }
                >
                  {(item.severity || item.impact)?.toUpperCase()}
                </Badge>
              )}
            </div>
            <p className="mt-2 text-gray-600">
              {type === "concerns" ? item.explanation : item.explanation}
            </p>
          </motion.li>
        ))}
        {!isActive && items.length > 3 && (
          <motion.li
            className="border rounded-lg p-4 blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: displayItems.length * 0.1 }}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-lg">
                {type === "concerns"
                  ? fakeItems.concern
                  : fakeItems.reassurance}
              </span>
              <Badge>
                {(fakeItems.severity || fakeItems.impact)?.toUpperCase()}
              </Badge>
            </div>
          </motion.li>
        )}
      </ul>
    );
  };

  const renderPremiumAccordition = (content: ReactNode) => {
    if (isActive) {
      return content;
    }

    return (
      <div className="relative">
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <Button onClick={onUpgrade} variant={"outline"}>
            Upgrade to Premium{/* TODO Translate */}
          </Button>
        </div>
        <div className="opacity-50">{content}</div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4">
      <Card className="ring-0 border-0 focus-visible:ring-offset-0 focus-visible:ring-0">
        <CardHeader>
          <CardTitle>Analysis Results{/* TODO Translate */}</CardTitle>
          <CardDescription>
            Based on concerns and reassurances identified{/* TODO Translate */}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between">
            <div className="w-1/2">
              <Card>
                <CardHeader>
                  <CardTitle>Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-md leading-relaxed">
                    {analysisResults.summary}
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="w-1/2 flex justify-center items-center mb-8">
              <div className="w-full h-full max-w-xs">
                <OverallScoreChart
                  overallScore={analysisResults.overallScore}
                  docType={analysisResults.docType}
                  createdAt={analysisResults.createdAt}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="ring-0 border-0 focus-visible:ring-offset-0 focus-visible:ring-0">
        <CardContent>
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="mb-20"
          >
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="concerns">Concerns</TabsTrigger>
              <TabsTrigger value="reassurances">Reassurances</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="concerns">
              <Card>
                <CardHeader>
                  <CardTitle>Concerns</CardTitle>
                </CardHeader>
                <CardContent>
                  {renderConcernsAndReassurances(
                    analysisResults.concerns,
                    "concerns"
                  )}
                  {!isActive && (
                    <p className="mt-4 text-center text-sm text-gray-500">
                      Upgrade to Premium to see all concerns
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reassurances">
              <Card>
                <CardHeader>
                  <CardTitle>Reassurances</CardTitle>
                </CardHeader>
                <CardContent>
                  {renderConcernsAndReassurances(
                    analysisResults.reassurances,
                    "reassurances"
                  )}
                  {!isActive && (
                    <p className="mt-4 text-center text-sm text-gray-500">
                      Upgrade to Premium to see all reassurances
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="details">
              {isActive ? (
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Document Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysisResults.keyFindings?.map(
                          (keyFinding, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center"
                            >
                              {keyFinding}
                            </motion.li>
                          )
                        )}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Recommdations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysisResults.recommendations?.map(
                          (recommendation, index) => (
                            <motion.li
                              key={index}
                              className="flex items-center"
                            >
                              {recommendation}
                            </motion.li>
                          )
                        )}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Document Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>
                      Upgrade to Premium to see document detailed analysis,
                      including key findings and recommendations.
                    </p>
                    <Button
                      variant={"outline"}
                      onClick={onUpgrade}
                      className="mt-4"
                    >
                      Upgrade to Premium
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid md:grid-cols-2 gap-2">
            {analysisResults.recommendations?.map((point: string, index) => (
              <li className="flex items-center" key={index}>
                {point}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="mb-6">
        {renderPremiumAccordition(
          <>
            <AccordionItem value="document-details">
              <AccordionTrigger>Document Details</AccordionTrigger>
              <AccordionContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    {/* <h3 className="font-semibold mb-2">
                      Duration and Termination
                    </h3>
                    <p>{analysisResults.relevantTimeline}</p> */}
                    <strong>Points for Clarifications</strong>
                    <p>{analysisResults.pointsForClarifications}</p>
                  </div>
                  <div>
                    {/* <h3 className="font-semibold mb-2">Legal Informatiob</h3> */}
                    <strong>Consistency</strong>
                    <p>{analysisResults.dataConsistency}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </>
        )}
      </Accordion>
    </div>
  );
}
