"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "FA">("EN");
  const links = [{href:"/garage",en:"The Garage",fa:"گاراژ"}, {href:"/compare",en:"Compare",fa:"مقایسه"}, {href:"/about",en:"About",fa:"درباره ما"}];
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07090ddd] backdrop-blur-xl">
    <div className="container flex h-20 items-center justify-between">
      <Link href="/" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500 font-black italic text-white">B</span>
        <span className="text-lg font-black tracking-[.12em]">BMW<span className="text-blue-400"> DISTRICT</span></span>
      </Link>
      <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
        {links.map(l=><Link key={l.href} href={l.href} className="transition hover:text-blue-400">{lang==="EN"?l.en:l.fa}</Link>)}
        <Link href="/garage" aria-label="Search"><Search size={18}/></Link>
        <button onClick={()=>setLang(lang==="EN"?"FA":"EN")} className="rounded-lg border border-white/15 px-3 py-2 text-xs font-bold">{lang}</button>
      </nav>
      <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <div className="container flex flex-col gap-4 pb-5 md:hidden">{links.map(l=><Link onClick={()=>setOpen(false)} key={l.href} href={l.href}>{lang==="EN"?l.en:l.fa}</Link>)}<button onClick={()=>setLang(lang==="EN"?"FA":"EN")} className="w-fit border border-white/20 px-3 py-2">{lang}</button></div>}
  </header>;
}
