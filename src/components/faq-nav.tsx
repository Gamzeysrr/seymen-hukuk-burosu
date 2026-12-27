"use client";

import { useState } from "react";

export function FaqNav({ topics }: { topics: { id: string; title: string }[] }) {
  const [active, setActive] = useState(topics[0].id);
  return <nav className="faq-nav" aria-label="Soru konuları"><p>KONULAR</p>{topics.map((topic) => <a key={topic.id} href={`#${topic.id}`} className={active === topic.id ? "active" : undefined} aria-current={active === topic.id ? "true" : undefined} onClick={() => setActive(topic.id)}>{topic.title}</a>)}</nav>;
}
