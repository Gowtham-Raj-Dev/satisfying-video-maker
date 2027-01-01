import React from "react";
import Link from "next/link";
import { TOPICS } from "@/lib/topics";

export default function TopicLinks({ except }: { except?: string }) {
  return (
    <nav aria-label="Topics" className="flex flex-wrap gap-2">
      {TOPICS.filter((t) => t.slug !== except).map((t) => (
        <Link
          key={t.slug}
          href={`/${t.slug}/`}
          className="px-3 py-2 rounded-md bg-[#141416] border border-[#29292D] hover:border-[#C4FF2E]/60 text-sm text-[#F5F5F5] transition-colors"
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
