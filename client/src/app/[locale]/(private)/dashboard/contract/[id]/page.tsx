"use client";

// Use path alias for cleaner import
import ContractResults from "@/app/(private)/dashboard/contract/[id]/_components/contract-results";

// Updated props to include locale
interface IContractResultsProps {
  params: { id: string; locale: string };
}

export default function ContractPage({
  params: { id, locale }, // Destructure locale here
}: IContractResultsProps) {
  // Pass contractId, locale isn't directly needed by ContractResults yet
  return <ContractResults contractId={id} />;
}
