"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, siteAsset } from "@/data/site";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <nav className="desktop-nav nav-left" aria-label="Ana navigasyon">{navItems.slice(0,3).map((item)=><Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>
        <Link href="/" className="brand" aria-label="Seymen Hukuk Bürosu ana sayfa" onClick={() => setOpen(false)}>
          <Image src={siteAsset("/images/seymen-hukuk-logo-transparent.webp")} alt="Seymen Hukuk Bürosu" width={236} height={165} priority />
        </Link>
        <nav className="desktop-nav nav-right" aria-label="Diğer sayfalar">{navItems.slice(3).map((item)=><Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>
        <button className="menu-toggle" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobil navigasyon">
          {navItems.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
