import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GamesCatalog from "@/components/GamesCatalog";
import { GAMES_REGISTRY } from "@/lib/games";
import { SITE } from "@/lib/site";
import TopicLinks from "@/components/TopicLinks";

export const metadata: Metadata = {
  title: { absolute: `${GAMES_REGISTRY.length} Satisfying Games & Physics Simulations – Free` },
  description:
    `Play ${GAMES_REGISTRY.length} free satisfying games in the browser: bouncing balls, marble races, hydraulic press, kinetic sand, liquid, space and domino chains.`,
  alternates: { canonical: `${SITE.url}/games/` },
};

export default function GamesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F5F5F5]">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]">
            Satisfying games and simulations
          </h1>
          <p className="text-sm text-[#A1A1AA] max-w-2xl">
            {GAMES_REGISTRY.length} free simulations that run in your browser. Open one to play, change it, or record it as a video.
          </p>
        </div>
        <GamesCatalog />
        <div className="space-y-4 pt-8 border-t border-[#29292D]">
          <h2 className="text-lg font-semibold">Browse by topic</h2>
          <TopicLinks />
        </div>
      </main>
      <Footer />
    </div>
  );
}
