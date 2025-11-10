// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import i18n from "@/lib/i18n";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isBot = request.headers.get("user-agent")?.match(/bot|crawler|spider/i);

  const lang = request.nextUrl.searchParams.get('lang');
  if (lang) {
    const response = NextResponse.next();
    response.cookies.set('i18next', lang);
    return response;
  }
  
  if (isBot) {
    const lang = request.nextUrl.searchParams.get("lang") || 
                request.cookies.get(i18n.options.detection?.lookupCookie || 'i18next') ||
                i18n.options.fallbackLng;

    const response = NextResponse.next();
    const finalLang = Array.isArray(lang) ? lang[0] : lang;
    
    response.cookies.set(
      i18n.options.detection?.lookupCookie || 'i18next', 
      finalLang.toString(),
      { path: '/' }
    );
    
    return response;
  }

  return NextResponse.next();
}