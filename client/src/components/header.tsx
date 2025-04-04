"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { UserButton } from "./shared/user-button";
import { Globe } from "lucide-react"; // Import Languages icon
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"; // Import Dropdown components

// SVG Flag Components with borders
const USFlag = () => (
  <svg
    viewBox="0 0 16 10"
    width="20"
    height="15"
    className="border border-black/20 rounded-sm"
  >
    <rect width="16" height="10" fill="#b22234" />
    <rect width="16" height="1" y="1" fill="#fff" />
    <rect width="16" height="1" y="3" fill="#fff" />
    <rect width="16" height="1" y="5" fill="#fff" />
    <rect width="16" height="1" y="7" fill="#fff" />
    <rect width="16" height="1" y="9" fill="#fff" />
    <rect width="7" height="5" fill="#3c3b6e" />
    <g fill="#fff">
      <rect x="0.5" y="0.5" width="1" height="1" />
      <rect x="2.5" y="0.5" width="1" height="1" />
      <rect x="4.5" y="0.5" width="1" height="1" />
      <rect x="1.5" y="1.5" width="1" height="1" />
      <rect x="3.5" y="1.5" width="1" height="1" />
      <rect x="0.5" y="2.5" width="1" height="1" />
      <rect x="2.5" y="2.5" width="1" height="1" />
      <rect x="4.5" y="2.5" width="1" height="1" />
      <rect x="1.5" y="3.5" width="1" height="1" />
      <rect x="3.5" y="3.5" width="1" height="1" />
    </g>
  </svg>
);

const RUFlag = () => (
  <svg
    viewBox="0 0 16 10"
    width="20"
    height="15"
    className="border border-black/20 rounded-sm"
  >
    <rect width="16" height="3.33" fill="#fff" />
    <rect width="16" height="3.33" y="3.33" fill="#0039a6" />
    <rect width="16" height="3.33" y="6.66" fill="#d52b1e" />
  </svg>
);

const KZFlag = () => (
  <svg
    viewBox="0 0 16 10"
    width="20"
    height="15"
    className="border border-black/20 rounded-sm"
  >
    <rect width="16" height="10" fill="#00afca" />

    <g transform="translate(8,5)">
      <circle r="1.2" fill="#fec50c" />
      <g stroke="#fec50c" strokeWidth="0.3">
        <line x1="0" y1="-1.6" x2="0" y2="-2.4" />
        <line x1="1.13" y1="-1.13" x2="1.7" y2="-1.7" />
        <line x1="1.6" y1="0" x2="2.4" y2="0" />
        <line x1="1.13" y1="1.13" x2="1.7" y2="1.7" />
        <line x1="0" y1="1.6" x2="0" y2="2.4" />
        <line x1="-1.13" y1="1.13" x2="-1.7" y2="1.7" />
        <line x1="-1.6" y1="0" x2="-2.4" y2="0" />
        <line x1="-1.13" y1="-1.13" x2="-1.7" y2="-1.7" />
      </g>

      <path
        fill="#fec50c"
        d="M -1,1 
           C -0.8,1.2 -0.2,1.1 0,1.1
           c0.2,0 0.8,0.1 1,-0.1
           c0.2,-0.2 0.2,-0.5 0,-0.7
           C 0.8,0.9 -0.8,0.9 -1,1z"
      />
    </g>
  </svg>
);


// Define nav items with translation keys
const navItems: { key: string; href: string }[] = [
  { key: "dashboard", href: "/dashboard" },
  { key: "pricing", href: "/pricing" },
  { key: "privacy_policy", href: "/privacy" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, i18n } = useTranslation();

  const changeLanguage = (newLocale: string) => {
    i18n.changeLanguage(newLocale);
  };

  return (
    <header className="px-4 top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href={`/`} className="mr-6 flex items-center space-x-2">
            LOGO
          </Link>
          <nav className="flex items-center space-x-7 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  pathname === item.href
                    ? "text-foreground"
                    : "text-foreground/60"
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
        </div>
        {/* Language Switcher Dropdown with Flags */}
        <div className="flex items-center space-x-4 ml-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
              >
                <Globe className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">{t("change_language")}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="!min-w-[auto] w-[fit-content] px-3">
              {[
                { code: "en", flag: <USFlag /> },
                { code: "ru", flag: <RUFlag /> },
                { code: "kk", flag: <KZFlag /> },
              ].map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onSelect={() => changeLanguage(lang.code)}
                  disabled={i18n.language === lang.code}
                  className={cn(
                    "cursor-pointer rounded-md p-2 text-sm flex items-center gap-2",
                    "hover:bg-[#9CCAFD]/10 focus:bg-[#9CCAFD]/10",
                    i18n.language === lang.code && "bg-[#9CCAFD]/20"
                  )}
                >
                  {lang.flag}
                  
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <UserButton />
        </div>
      </div>
    </header>
  );
}
