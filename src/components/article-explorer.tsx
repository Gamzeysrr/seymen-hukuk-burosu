"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
type Article = (typeof import("@/data/site").articles)[number];
const categories = ["Tümü", "İş Hukuku", "Ticaret Hukuku", "Gayrimenkul Hukuku"];

export function ArticleExplorer({ articles }: { articles: Article[] }) {
  const [category, setCategory] = useState("Tümü");
  const visible = category === "Tümü" ? articles : articles.filter((article) => article.category === category);
  return <>
    <div className="filter-list" aria-label="Makale kategorileri">{categories.map((item) => <button className={category === item ? "active" : ""} key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="article-list">{visible.map((article,index) => <article className={`article-card ${index===0?"featured":""}`} key={article.slug}>
      <div className="article-thumb"><Image src={article.image} alt="Klasik taş cephe ve sütun detayları" fill sizes="(max-width: 699px) 100vw, 35vw" style={{ objectPosition: article.imagePosition }} /></div>
      <div><span className="article-meta">{article.category}</span><h2>{article.title}</h2><p>{article.summary}</p><div className="article-meta">{article.date} · {article.read}</div><p><Link href={`/makaleler/${article.slug}`} className="text-link">Makaleyi Oku <ArrowRight size={15} /></Link></p></div>
    </article>)}</div>
  </>;
}
