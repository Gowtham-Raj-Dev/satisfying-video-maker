import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Play, Sliders } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GameCard from "@/components/GameCard";
import FaqSection from "@/components/FaqSection";
import TopicLinks from "@/components/TopicLinks";
import { GAMES_REGISTRY } from "@/lib/games";
import { SITE } from "@/lib/site";
import { TOPICS } from "@/lib/topics";

export const dynamicParams = false;

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const t = TOPICS.find((x) => x.slug === topic);
  if (!t) return {};
  const url = `${SITE.url}/${t.slug}/`;
  return {
    title: { absolute: t.title },
    description: t.description,
    alternates: { canonical: url },
    openGraph: { title: t.title, description: t.description, url, type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: t.h1 }] },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: ["/og-image.png"] },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  const t = TOPICS.find((x) => x.slug === topic);
  if (!t) notFound();
  const games = t.games.map((id) => GAMES_REGISTRY.find((g) => g.id === id)).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const first = games[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.h1,
    description: t.description,
    url: `${SITE.url}/${t.slug}/`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: games.length,
      itemListElement: games.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.name, url: `${SITE.url}/game/${g.id}/` })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F5F5F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-12">
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">{t.h1}</h1>
          <p className="text-base text-[#A1A1AA] leading-relaxed">{t.answer}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={`/game/${first.id}/`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#C4FF2E] hover:bg-[#D4FF63] text-[#0B0B0C] text-sm font-semibold transition-colors"
            >
              <Play className="w-4 h-4 fill-[#0B0B0C]" />
              <span>Play {first.name}</span>
            </Link>
            <Link
              href={`/studio/?game=${first.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#141416] hover:bg-[#1B1B1E] border border-[#29292D] text-sm font-medium transition-colors"
            >
              <Sliders className="w-4 h-4 text-[#C4FF2E]" />
              <span>Make a video</span>
            </Link>
          </div>
        </div>

        <section className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-semibold">{games.length} simulations to try</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {games.map((g) => (
              <GameCard key={g.id} game={g} showPreview />
            ))}
          </div>
        </section>

        <section className="space-y-4 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-semibold">How to do it</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            {t.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <FaqSection faq={t.faq} />

        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold">More to watch and make</h2>
          <TopicLinks except={t.slug} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
