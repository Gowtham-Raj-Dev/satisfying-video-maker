import React from "react";
import Link from "next/link";
import { GAMES_REGISTRY } from "@/lib/games";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B0B0C] border-t border-[#29292D] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#29292D]">
          <div className="md:col-span-12 space-y-3">
            <div className="text-sm font-semibold text-[#F5F5F5]">
              Satisfying Video Maker <span className="text-[#A1A1AA] font-normal">by {SITE.brand}</span>
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-md">
              A browser-native physics playground and local MP4 video creation studio. Every frame and audio tone is rendered directly on your device—no account, no cloud rendering queue, and no watermarks.
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-[#A1A1AA] pt-1">
              <Link href="/explore/" className="hover:text-[#F5F5F5] transition-colors">Explore</Link>
              <Link href="/games/" className="hover:text-[#F5F5F5] transition-colors">All {GAMES_REGISTRY.length} Games</Link>
              <Link href="/studio/" className="hover:text-[#F5F5F5] transition-colors">Video Studio</Link>
              <Link href="/creations/" className="hover:text-[#F5F5F5] transition-colors">My Creations</Link>
              <Link href="/about/" className="hover:text-[#F5F5F5] transition-colors">About</Link>
              <Link href="/contact/" className="hover:text-[#F5F5F5] transition-colors">Contact</Link>
              <Link href="/privacy/" className="hover:text-[#F5F5F5] transition-colors">Privacy</Link>
              <Link href="/terms/" className="hover:text-[#F5F5F5] transition-colors">Terms</Link>
            </div>
          </div>

          {/* CodeLove network with the logo beside it, same as every CodeLove site */}
          <div className="md:col-span-12 grid gap-10 border-t border-[#29292D] pt-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <nav aria-label="CodeLove network">
              <h2 className="text-sm font-semibold text-[#F5F5F5]">CodeLove network</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#A1A1AA] sm:grid-cols-3 lg:grid-cols-4">
                {SITE.network.map((net) => (
                  <li key={net.name}>
                    <a href={net.url} title={net.desc} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F5F5] transition-colors">
                      {net.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="max-w-[260px] lg:justify-self-end">
              <a
                href="https://codelove.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeLove — codelove.in"
                className="block w-fit transition-opacity hover:opacity-85"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/codelove/codelove-footer-on-dark.png" alt="CodeLove" width={704} height={144} loading="lazy" className="h-12 w-auto" />
              </a>
              {/* What CodeLove is, in one line — same text on every CodeLove site. */}
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                CodeLove makes free web tools, apps and games for creators, students and developers — simple to use, no hidden fees.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <div>
            &copy; {new Date().getFullYear()} {SITE.brand}. Built by{" "}
            <a href={SITE.creatorUrl} target="_blank" rel="noopener noreferrer" className="text-[#F5F5F5] hover:underline">
              {SITE.creator}
            </a>
            .
          </div>
          <div className="flex items-center gap-4">
            <span>100% Client-Side Processing</span>
            <span>·</span>
            <span>No Watermark</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
