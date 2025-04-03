"use client";

import UserContracts from "@/components/dashboard/user-contracts";
import { UploadModal } from "@/components/modals/upload-modal";
import { Button } from "@/components/ui/button";
import { useState } from "react";

// This page now receives locale params
export default function Dashboard({ params }: { params: { locale: string } }) {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  return (
    <div>
      <UserContracts />
    </div>
  );
}
