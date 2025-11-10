"use client";

import DocumentResults from "./_components/document-results";

interface IDocumentResultsProps {
  params: { id: string };
}

export default function DocumentPage({
  params: { id },
}: IDocumentResultsProps) {
  return <DocumentResults documentId={id} />;
}
