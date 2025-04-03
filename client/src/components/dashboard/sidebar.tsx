"use client";

import { cn } from "@/lib/utils";
import { FileText, Home, LayoutDashboard, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ElementType } from "react";
import { useTranslation } from "react-i18next"; // Import useTranslation
import type { TFunction } from 'i18next'; // Import TFunction type for prop typing

export const Sidebar = () => {
  return (
    <aside className="bg-white text-black border-r border-gray-200 w-[280px] min-h-screen hidden lg:block">
      {SidebarContent()}
    </aside>
  );
};

const SidebarContent = () => {
  const pathname = usePathname();
  const { t } = useTranslation(); // Get translation function

  // Use translation keys for labels
  const sidebarItems = [
    // {
    //   icon: Home,
    //   labelKey: "home", // Use key instead of label
    //   href: "/",
    // },
    {
      icon: LayoutDashboard,
      labelKey: "dashboard", // Use key instead of label
      href: "/dashboard",
    },
    {
      icon: FileText,
      labelKey: "results", // Use key instead of label
      href: "/dashboard/results",
    },
    {
      icon: Settings,
      labelKey: "settings", // Use key instead of label
      href: "/dashboard/settings",
    },
  ];

  return (
    <div className="bg-white text-black h-full flex flex-col">
      <nav className="flex-grow p-6">
        <ul role="list" className="flex flex-col flex-grow">
          <li>
            <ul role="list" className="-mx-2 space-y-1">
              {sidebarItems.map((item) => (
                // Pass t function to Navlink
                <Navlink key={item.labelKey} path={pathname} link={item} t={t} />
              ))}
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
};

const Navlink = ({
  path,
  link,
  t, // Accept t function
}: {
  path: string;
  link: {
    icon: ElementType;
    labelKey: string; // Use labelKey
    href: string;
    target?: string;
  };
  t: TFunction; // Define type for t function
}) => {
  return (
    <li key={link.labelKey}> {/* Use labelKey for key */}
      <Link
        href={link.href}
        target={link.target}
        className={cn(
          "group flex h-9 items-center gap-x-3 rounded-md px-3 text-sm font-semibold leading-5 text-black",
          path === link.href ? "bg-gray-200" : "hover:bg-gray-200"
        )}
      >
        <link.icon className="size-4 shrink-0" />
        {t(link.labelKey)} {/* Translate the label using the key */}
      </Link>
    </li>
  );
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
