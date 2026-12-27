export const navItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/calisma-alanlari", label: "Çalışma Alanları" },
  { href: "/ekibimiz", label: "Ekibimiz" },
  { href: "/sikca-sorulan-sorular", label: "Sık Sorulanlar" },
  { href: "/iletisim", label: "İletişim" },
];

export const siteAsset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const practiceAreas = [
  { slug: "is-hukuku", title: "İş Hukuku", icon: "briefcase", description: "İş ilişkilerinden doğan hukuki süreçlere yönelik değerlendirme ve danışmanlık." },
  { slug: "ticaret-hukuku", title: "Ticaret Hukuku", icon: "chart", description: "Ticari faaliyetler, şirketler ve sözleşmeler hakkında hukuki destek." },
  { slug: "gayrimenkul-hukuku", title: "Gayrimenkul Hukuku", icon: "home", description: "Taşınmazlarla ilgili işlem ve uyuşmazlıklara yönelik hukuki değerlendirme." },
  { slug: "aile-hukuku", title: "Aile Hukuku", icon: "users", description: "Aile ilişkilerinden kaynaklanan hukuki konularda özenli yaklaşım." },
  { slug: "ceza-hukuku", title: "Ceza Hukuku", icon: "scale", description: "Ceza yargılaması süreçlerinde hak ve yükümlülükler çerçevesinde hukuki destek." },
  { slug: "icra-iflas-hukuku", title: "İcra ve İflas Hukuku", icon: "landmark", description: "Alacak, icra takibi ve iflas süreçlerine yönelik değerlendirme." },
  { slug: "idare-hukuku", title: "İdare Hukuku", icon: "building", description: "İdari işlem ve eylemlerden doğan hukuki konularda destek." },
];

export const founders = [
  { slug: "beyzanur-seymen", name: "Beyza Nur Seymen" },
  { slug: "fatmanur-seymen", name: "Fatma Nur Seymen" },
];

export const intro = "Hukuki bilgi, özenli çalışma ve açık iletişim ilkeleriyle; her konuyu kendi koşulları içinde değerlendiriyoruz.";
