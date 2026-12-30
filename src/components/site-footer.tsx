import Image from "next/image";
import Link from "next/link";
import { navItems, siteAsset } from "@/data/site";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap footer-main">
      <Link href="/" aria-label="Seymen Hukuk Bürosu ana sayfa"><Image src={siteAsset("/images/seymen-hukuk-logo-transparent.webp")} alt="Seymen Hukuk Bürosu" width={180} height={126} /></Link>
      <div className="footer-links">{navItems.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
      <div className="footer-legal"><Link href="/kvkk">KVKK</Link><Link href="/gizlilik">Gizlilik</Link></div>
    </div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Seymen Hukuk Bürosu</span><span>Bilgilendirme amaçlıdır.</span></div>
  </footer>;
}
