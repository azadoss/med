// middleware.ts
import { NextRequest, NextResponse } from 'next/server'
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

const locales = ['en', 'ru', 'kk']
const defaultLocale = 'en'

export function middleware(request: NextRequest) {
  // Only handle SEO crawlers
  const isBot = request.headers.get('user-agent')?.match(/bot|crawler|spider/i)

  if (isBot) {
    const headers = { 'accept-language': request.headers.get('accept-language') || 'en' }
    const languages = new Negotiator({ headers }).languages()
    const locale = match(languages, locales, defaultLocale)
    
    const url = request.nextUrl.clone()
    url.searchParams.set('lang', locale)
    
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}