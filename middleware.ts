import createMiddleware from 'next-intl/middleware';
import {NextRequest, NextResponse} from 'next/server';
import {locales} from './lib/i18n';

const handleLocale=createMiddleware({locales,defaultLocale:'en',localePrefix:'always',localeDetection:false,localeCookie:false});

export default function middleware(request:NextRequest){
 const path=request.nextUrl.pathname;
 if(locales.some(l=>path==='/'+l || path.startsWith('/'+l+'/'))) return handleLocale(request);
 const saved=request.cookies.get('CM_LANG')?.value;
 const preferences=(request.headers.get('accept-language')||'').toLowerCase().split(',').map(item=>{
   const [tag,q]=item.trim().split(/\s*;\s*q\s*=\s*/);
   return {lang:tag.split('-')[0],weight:q===undefined?1:Number(q)};
 }).filter(p=>p.weight>0 && p.weight<=1).sort((a,b)=>b.weight-a.weight);
 const lang=locales.find(l=>l===saved) || preferences.find(p=>locales.some(l=>l===p.lang))?.lang || 'en';
 const url=request.nextUrl.clone();
 url.pathname='/'+lang+path;
 const response=NextResponse.redirect(url,307);
 response.headers.set('Cache-Control','private, no-store');
 response.headers.set('Vary','Accept-Language, Cookie');
 return response;
}
export const config = {
  matcher: ['/((?!api|_next|.*\\..*).*)']
};
