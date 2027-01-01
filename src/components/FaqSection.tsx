import React from "react";
import { Faq, faqJsonLd } from "@/lib/topics";

/** Questions with plain answers, plus the same text as FAQ data. */
export default function FaqSection({ faq, title = "Questions and answers" }: { faq: Faq[]; title?: string }) {
  return (
    <section className="space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />
      <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F5F5]">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faq.map((f) => (
          <div key={f.q} className="p-5 rounded-lg bg-[#141416] border border-[#29292D] space-y-2">
            <h3 className="text-sm font-semibold text-[#F5F5F5]">{f.q}</h3>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
