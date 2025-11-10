import { ProtectedLayout } from "@/components/dashboard/protected-layout";
import DashboardLayout from "@/components/dashboard/sidebar";
import ClientOnly from "@/components/shared/client-only"; // Import ClientOnly

// Layout no longer receives locale param
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedLayout>
      <DashboardLayout>
        {/* Wrap children in ClientOnly to prevent SSR issues with nested client components */}
        <ClientOnly>
          <main className="flex-1 overflow-x-hidden bg-white overflow-y-auto p-6">
            {children}
          </main>
        </ClientOnly>
      </DashboardLayout>
    </ProtectedLayout>
  );
}
