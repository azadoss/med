import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { useDocumentStore } from "@/store/zustand";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { AnimatePresence, motion } from "framer-motion";
import { Dna, FileText, Loader2, Sparkles, Trash } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { useRouter } from "next/navigation";
import { t } from "i18next";

interface IUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadComplete: () => void;
}

export function UploadModal({
  isOpen,
  onClose,
  onUploadComplete,
}: IUploadModalProps) {
  const { setAnalysisResults } = useDocumentStore();
  const router = useRouter();

  // State now tracks multiple files and their detected types
  const [files, setFiles] = useState<File[]>([]);
  const [detectedTypes, setDetectedTypes] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"upload" | "detecting" | "confirm" | "processing" | "done">("upload");

  // Update dropzone to allow up to 5 files and multiple selection
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        setFiles(acceptedFiles);
        setError(null);
        setStep("upload");
      } else {
        setError("No file selected");
      }
    },
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "application/msword": [".doc"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
      "text/plain": [".txt"],
      "application/vnd.google-apps.document": ["Google Docs"],
      "application/vnd.google-apps.spreadsheet": ["Google Sheets"],
      "text/csv": [".csv"],
      "image/png": [".png"],
      "image/jpeg": [".jpeg", ".jpg"],
    },
    maxFiles: 5,
    multiple: true,
  });

  // Detect document types for all selected files
  const handleFileUpload = async () => {
    if (files.length > 0) {
      setStep("detecting");
      try {
        const detected = await Promise.all(
          files.map(async (file) => {
            const formData = new FormData();
            formData.append("document", file);
            const response = await api.post<{ detectedType: string }>(`/documents/detect-type`, formData, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data.detectedType;
          })
        );
        setDetectedTypes(detected);
        setStep("confirm");
      } catch (err) {
        console.error(err);
        setError("Failed to detect document type");
        setStep("upload");
      }
    }
  };

  // Upload (analyze) all files after confirmation
  const handleAnalyzeDocument = async () => {
    if (files.length > 0 && detectedTypes.length === files.length) {
      setStep("processing");
      try {
        const results = await Promise.all(
          files.map(async (file, index) => {
            const formData = new FormData();
            formData.append("document", file);
            formData.append("docType", detectedTypes[index]);
            const response = await api.post(`/documents/analyze`, formData, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            return response.data;
          })
        );
        // Optionally, you can store all results or merge them as needed.
        // For now, we just store the first result as an example.
        setAnalysisResults(results[0]);
        setStep("done");
        onUploadComplete();
      } catch (err) {
        console.error(err);
        setError("Failed to upload document(s)");
        setStep("upload");
      }
    }
  };

  const handleClose = () => {
    onClose();
    setFiles([]);
    setDetectedTypes([]);
    setError(null);
    setStep("upload");
  };

  const renderContent = () => {
    switch (step) {
      case "upload": {
        return (
          <AnimatePresence>
            <motion.div>
              <div
                {...getRootProps()}
                className={cn(
                  "border-2 border-dashed rounded-lg p-8 mt-8 mb-4 text-center transition-colors",
                  isDragActive ? "border-primary bg-primary/10" : "border-gray-300 hover:border-gray-400"
                )}
              >
                <input {...getInputProps()} />
                <motion.div>
                  <FileText className="mx-auto size-16 text-primary" />
                </motion.div>
                <p className="mt-6 text-sm text-gray-600">{t("drag_and_drop")}</p>
                <p className="bg-yellow-500/30 border border-yellow-500 border-dashed text-yellow-700 p-2 rounded mt-6">
                  {t("format_support.title")}
                  <br />
                  {t("format_support.formats.added")}
                </p>
              </div>
              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, idx) => (
                    <div
                      key={idx}
                      className="bg-green-500/30 border border-green-500 border-dashed text-green-700 p-2 rounded flex items-center justify-between"
                    >
                      <span>
                        {file.name} <span className="text-sm text-gray-600">({file.size} bytes)</span>
                      </span>
                      <Button
                        variant={"ghost"}
                        size={"sm"}
                        className="hover:bg-green-500"
                        onClick={() => setFiles(files.filter((_, i) => i !== idx))}
                      >
                        <Trash className="size-5 hover:text-green-900" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              {files.length > 0 && (
                <Button className="mt-4 w-full mb-4" onClick={handleFileUpload}>
                  <Sparkles className="mr-2 size-4" />
                  {t("analysis.analyzeWithAnamnes")}
                </Button>
              )}
              {error && <p className="text-red-500 mt-2">{error}</p>}
            </motion.div>
          </AnimatePresence>
        );
      }
      case "detecting": {
        return (
          <AnimatePresence>
            <motion.div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="size-16 animate-spin text-primary" />
              <p className="mt-4 text-lg font-semibold">{t("analysis.detectingDocType")}</p>
              <span className="text-sm text-muted-foreground mt-4">{t("analysis.detectingDescription")}</span>
            </motion.div>
          </AnimatePresence>
        );
      }
      case "confirm": {
        return (
          <AnimatePresence>
            <motion.div>
              <div className="flex flex-col space-y-4 mb-4">
                <p className="mb-4">
                  {t("analysis.detectedDescription", "We have identified the types of the documents you uploaded. This helps us tailor the analysis to your specific needs.")}
                </p>
                <ul className="list-disc ml-6">
                  {files.map((file, idx) => (
                    <li key={idx} className="mt-2">
                      <span className="font-semibold">{file.name}</span>: {detectedTypes[idx]}
                    </li>
                  ))}
                </ul>
                <p className="mt-4">{t("analysis.confirmation", "Would you like to analyze these documents with AI?")}</p>
              </div>
              <div className="flex space-x-4 mt-4">
                <Button onClick={handleAnalyzeDocument}>
                  {t("analysis.start", "Start Analysis")}
                </Button>
                <Button onClick={() => setStep("upload")} variant={"outline"} className="flex-1">
                  {t("analysis.tryAnotherFile", "Try Another Document")}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        );
      }
      case "processing": {
        return (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-8"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Dna className="size-20 text-primary" />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-lg font-semibold text-gray-700"
              >
                Analyzing...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-2 text-sm text-gray-700"
              >
                This may take some time.
              </motion.p>
              <motion.div
                className="w-64 h-2 bg-gray-200 rounded-full mt-6 overflow-hidden"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 10, ease: "linear" }}
              >
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 10, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        );
      }
      case "done": {
        return (
          <AnimatePresence>
            <motion.div>
              <Alert className="mt-4">
                <AlertTitle>Analysis completed</AlertTitle>
                <AlertDescription>
                  Your document(s) have been analyzed. You can now view the results.
                </AlertDescription>
              </Alert>

              <motion.div className="mt-6 flex flex-col space-y-3 relative">
                <Button onClick={() => router.push(`/dashboard/results`)}>
                  View results
                </Button>
                <Button variant={"outline"} onClick={handleClose}>
                  Close
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        );
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent>{renderContent()}</DialogContent>
    </Dialog>
  );
}
