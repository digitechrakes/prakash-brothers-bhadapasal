"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FAQ({ items }: { items: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{items.map(([question, answer], index) => <div className="faq-item" key={question}><button className="faq-question" aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}>{question}<ChevronDown size={17} style={{transform:open === index ? "rotate(180deg)" : "none",transition:"transform .2s"}}/></button><p id={`faq-answer-${index}`} className="faq-answer" hidden={open !== index}>{answer}</p></div>)}</div>;
}
