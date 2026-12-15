'use client';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { locales } from '@/lib/i18n';
import BrandLogo from './BrandLogo';
import { useBrandScroll } from '@/lib/useBrandScroll';
export default function Header() {
 const t = useTranslations('common'); const locale = useLocale(); const pathname = usePathname();
 const [open, setOpen] = useState(false);
 const headerRef = useRef<HTMLElement>(null);
 useBrandScroll(headerRef);
 useEffect(() => { const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, []);
 const paths = ['home', 'about', 'services', 'news', 'team', 'contact'] as const;
 const href = (key: string) => `/${locale}/${key === 'home' ? '' : `${key}/`}`;
 const [choice,setChoice]=useState('auto');
 useEffect(()=>{const saved=document.cookie.split('; ').find(v=>v.startsWith('CM_LANG='))?.split('=')[1];const preferred=(navigator.languages?.length?navigator.languages:[navigator.language]).map(s=>s.toLowerCase().split('-')[0]).find(s=>locales.some(l=>l===s))||'en';setChoice(saved===locale?saved:(!saved&&preferred===locale?'auto':'direct'))},[locale]);
 const autoLabel={zh:'自动 · 跟随浏览器',it:'Automatico · Browser',en:'Auto · Browser language',de:'Automatisch · Browsersprache',fr:'Automatique · Navigateur',es:'Automático · Navegador',pt:'Automático · Navegador',ja:'自動 · ブラウザの言語'}[locale as typeof locales[number]];
 const names={zh:'中文',it:'Italiano',en:'English',fr:'Français',de:'Deutsch',es:'Español',pt:'Português',ja:'日本語'};
 function switchLanguage(target:string){
   const auto=target==='auto';
   document.cookie='CM_LANG='+(auto?'':target)+'; Path=/; Max-Age='+(auto?0:31536000)+'; SameSite=Lax; Secure';
   const preferred=(navigator.languages?.length?navigator.languages:[navigator.language]).map(s=>s.toLowerCase().split('-')[0]).find(s=>locales.some(l=>l===s))||'en';
   const url=new URL(window.location.href);
   const parts=url.pathname.split('/'); parts[1]=auto?preferred:target; url.pathname=parts.join('/');
   setChoice(target); setOpen(false);
   if(url.href!==window.location.href) window.location.assign(url.href);
 }
 const picker=<label className="relative focus-within:ring-2 inline-flex items-center gap-1 text-sm cursor-pointer" style={{minHeight:44,minWidth:48,justifyContent:'center'}}>
 <span aria-hidden="true">🌐 {locale.toUpperCase()} ▾</span>
 <select aria-label={'Language · '+names[locale as keyof typeof names]} value={choice} onChange={e=>switchLanguage(e.target.value)} style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0,cursor:'pointer',fontSize:16,color:'#071b50',background:'white'}}>
 {choice==='direct' && <option hidden disabled value="direct">{names[locale as keyof typeof names]}</option>}<option value="auto">{autoLabel}</option>{locales.map(l=><option key={l} lang={l} value={l}>{names[l]}</option>)}</select></label>;
 return <header ref={headerRef} data-brand-mode="rest" className="site-header fixed top-0 left-0 right-0 z-50">
  <nav className="container-modern" aria-label={locale === 'zh' ? '主导航' : 'Navigazione principale'}>
   <div className="h-20 flex items-center justify-between gap-1">
    <Link href={`/${locale}/`} className="brand-mark" aria-label="CIAOMIND"><BrandLogo /></Link>
    <div className="hidden lg:flex items-center gap-1">{paths.map(key => <Link key={key} href={href(key)} aria-current={pathname.replace(/\/$/, '') === href(key).replace(/\/$/, '') ? 'page' : undefined} className="rounded-lg px-3 py-2 hover:bg-white/10">{t(key)}</Link>)}{picker}</div>
    <div className="lg:hidden flex items-center">{picker}<button type="button" className="lg:hidden rounded-lg p-3" aria-expanded={open} aria-controls="mobile-navigation" aria-label={locale === 'zh' ? '切换导航菜单' : 'Apri o chiudi il menu'} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button></div>
   </div>
   {open ? <div id="mobile-navigation" className="lg:hidden max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-white/20 pb-4">{paths.map(key => <Link key={key} href={href(key)} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3 hover:bg-white/10">{t(key)}</Link>)}</div> : null}
  </nav>
 </header>;
}

