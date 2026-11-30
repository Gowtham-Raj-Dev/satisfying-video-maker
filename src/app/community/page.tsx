import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommunityBoard from "@/components/CommunityBoard";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community Messages — Simulation Ideas & Feedback",
  description:
    "Suggest new physics simulations, ASMR sound packs, export presets, or report bugs for Satisfying Video Maker.",
  alternates: { canonical: `${SITE.url}/community/` },
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F5F5F5]">
      <Navbar />
      <main className="flex-1 w-full">
        <CommunityBoard
          site="satisfying-video-maker.codelove.in"
          siteName="Satisfying Video Maker"
          subtitle="Pitch new physics simulations, ASMR audio effects, visual themes, or report rendering bugs. Replies from Gowtham appear directly here."
          topics={["New Simulation", "Physics & Collisions", "ASMR Audio", "MP4 Export", "Games"]}
          placeholder="What satisfying simulation or studio feature should we build next?"
          theme="dark"
          accent="#C4FF2E"
          accentInk="#0B0B0C"
        />
      </main>
      <Footer />
    </div>
  );
}
