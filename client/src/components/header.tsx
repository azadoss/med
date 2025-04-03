"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { UserButton } from "./shared/user-button";
import { Languages } from "lucide-react"; // Import Languages icon
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"; // Import Dropdown components

// Define nav items with translation keys
const navItems: { key: string; href: string }[] = [
  { key: "dashboard", href: "/dashboard" },
  // { key: "pricing", href: "/pricing" },
  // Assuming 'Privacy Policy' doesn't have a translation key yet, keep as is or add one
  // { key: "privacy_policy", href: "/privacy" },
];

// Header no longer needs locale prop
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, i18n } = useTranslation(); // Use i18n instance for current language

  const changeLanguage = (newLocale: string) => {
    // Get current language from i18n instance
    const currentLocale = i18n.language;

    // No need to manipulate pathname, just change i18n language
    // The component will re-render with new translations
    i18n.changeLanguage(newLocale);

    // Remove router.push logic
    /*
    let basePath = pathname;
    if (pathname.startsWith(`/${currentLocale}`)) {
      basePath = pathname.substring(currentLocale.length + 1); // +1 for the slash
      // Ensure basePath starts with a slash if it's not empty
      if (basePath !== '' && !basePath.startsWith('/')) {
          basePath = '/' + basePath;
      }
    } else {
      // Fallback or error handling if prefix isn't found
      console.warn(`[Header] Could not strip locale prefix '${currentLocale}' from pathname '${pathname}'. Using pathname as base.`);
      // Ensure basePath starts with a slash if it's not empty
       if (basePath !== '' && !basePath.startsWith('/')) {
          basePath = '/' + basePath;
      }
    }
    */
  };

  return (
    <header className="sticky px-4 top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          {/* Logo link goes to root */}
          <Link href={`/`} className="mr-6 flex items-center space-x-2">
            LOGO
          </Link>
          <nav className="flex items-center space-x-7 text-sm font-medium">
            {navItems.map((item) => (
              // Nav links no longer need locale prefix
              <Link
                key={item.key}
                href={item.href} // Use original href
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  // Pathname check uses original href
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
         {/* Language Switcher Dropdown */}
         <div className="flex items-center space-x-4 ml-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Languages className="h-[1.2rem] w-[1.2rem]" />
                  <span className="sr-only">Change language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => changeLanguage('en')} disabled={i18n.language === 'en'}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => changeLanguage('ru')} disabled={i18n.language === 'ru'}>
                  Русский
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => changeLanguage('kk')} disabled={i18n.language === 'kk'}>
                  Қазақша
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <UserButton />
        </div>
      </div>
    </header>
  );
}
