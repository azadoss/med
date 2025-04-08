"use client";

import { useState } from "react"; // Import useState
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import logo from "../app/logo.png";
import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { UserButton } from "./shared/user-button";
import { Globe, Menu, X } from "lucide-react"; // Import Menu and X icons
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

const ESFlag = () => (
  <svg
    viewBox="0 0 16 10"
    width="20"
    height="15"
    xmlns="http://www.w3.org/2000/svg"
    className="border border-black/20 rounded-sm"
  >
    {/* Top Red Stripe */}
    <rect width="16" height="2.5" y="0" fill="#AA151B" />
    {/* Middle Yellow Stripe */}
    <rect width="16" height="5" y="2.5" fill="#F1BF00" />
    {/* Bottom Red Stripe */}
    <rect width="16" height="2.5" y="7.5" fill="#AA151B" />

    {/* Center Emblem Group (placed in the middle of the flag) */}
    <g transform="translate(8,5)">
      {/* Simplified shield */}
      <path
        d="M -1,0 
           L 1,0 
           L 0.8,1.5 
           Q 0,2  -0.8,1.5 Z"
        fill="white"
        stroke="black"
        strokeWidth="0.1"
      />
      {/* Simplified crown on top of the shield */}
      <path
        d="M -1,0 
           L -0.7,-0.5 
           L -0.4,0 
           L -0.1,-0.5 
           L 0.2,0 
           L 0.5,-0.5 
           L 0.8,0 
           Z"
        fill="gold"
        stroke="black"
        strokeWidth="0.1"
      />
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
  // { key: "dashboard", href: "/dashboard" },
  { key: "nav.how_it_works", href: "#how-it-works" },
  { key: "nav.features", href: "#features" },
  { key: "nav.pricing", href: "#pricing" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State for mobile menu

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.cookie = `i18next=${lng}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
    localStorage.setItem("i18nextLng", lng);
    document.title = t("seo.title");
    if (navigator.userAgent.match(/bot|crawler|spider/i)) {
      window.location.reload();
    }
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="sticky px-4 sm:px-6 md:px-14 top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center"> {/* Removed space-x-3 for better mobile spacing */}
          <Link href={`/`} className="flex items-center space-x-3">
            <Image src={logo} alt="Logo" width={32} height={32} />
            <span className="text-xl font-bold">{t('nav.brand')}</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (Hidden on Mobile) */}
        <nav className="hidden md:flex items-center space-x-7 font-medium">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === item.href ? "text-foreground" : "text-foreground/60"
              )}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* Right: Desktop Language Switcher & User Button (Hidden on Mobile) */}
        <div className="hidden md:flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">{t("change_language")}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="!min-w-[auto] w-[fit-content] px-3">
              {[
                { code: "en", flag: <USFlag /> },
                { code: "es", flag: <ESFlag /> },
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

        {/* Mobile Menu Button (Visible on Mobile) */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">{isMobileMenuOpen ? t("close_menu") : t("open_menu")}</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background/95 backdrop-blur border-t border-b shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "text-lg transition-colors hover:text-foreground/80 w-full text-center py-2",
                  pathname === item.href ? "text-foreground font-semibold" : "text-foreground/60",
                  "hover:bg-muted" // Add hover background for better UX
                )}
                onClick={toggleMobileMenu} // Close menu on link click
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          {/* Mobile Language Switcher & User Button */}
          <div className="flex flex-col items-center space-y-4 py-4 border-t">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Globe className="h-[1.2rem] w-[1.2rem]" />
                  <span>{t("change_language")}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="!min-w-[auto] w-[fit-content] px-3">
                {[
                  { code: "en", flag: <USFlag /> },
                  { code: "es", flag: <ESFlag /> },
                  { code: "ru", flag: <RUFlag /> },
                  { code: "kk", flag: <KZFlag /> },
                ].map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onSelect={() => {
                      changeLanguage(lang.code);
                      toggleMobileMenu(); // Close menu on language change
                    }}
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
            <div onClick={toggleMobileMenu}> {/* Wrap UserButton to close menu */}
              <UserButton />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
