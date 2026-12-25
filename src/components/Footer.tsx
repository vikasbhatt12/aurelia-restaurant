"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { handleAnchor } from "@/lib/lenis";

interface FooterProps {
  onOpenReservation: (note?: string) => void;
}

const CURRENT_YEAR = 2026;

export default function Footer({ onOpenReservation }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="visit"
      className="bg-[#161513] text-[#F4F0E8] border-t border-[#F4F0E8]/12 pt-20 pb-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-20 border-b border-[#F4F0E8]/12">
          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B]">
              Location
            </div>
            <p className="text-sm text-[#F4F0E8]/80 leading-relaxed font-light">
              142 Mercer Street
              <br />
              SoHo, New York, NY 10012
              <br />
              +1 (212) 555-0188
            </p>
            <button
              type="button"
              onClick={() => onOpenReservation()}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8] hover:text-[#B59A6B] border-b border-[#F4F0E8]/30 pb-1 transition-colors cursor-pointer"
            >
              <span>Reserve a Table</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B]">
              Evening Hours
            </div>
            <p className="text-sm text-[#F4F0E8]/80 leading-relaxed font-light">
              Tuesday – Sunday
              <br />
              5:30 PM – 11:00 PM
              <br />
              <span className="text-[#8E867B]">
                Monday — Closed for Cellar Curation
              </span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E867B]">
              Dress Code: Smart Evening Attire
            </p>
          </div>

          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.28em] text-[#B59A6B]">
              The Cellar Dispatch
            </div>
            <p className="text-sm text-[#8E867B] leading-relaxed font-light">
              Priority invitations to seasonal menu unveilings and winemaker
              dinners.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs text-[#B59A6B] border border-[#B59A6B]/40 px-4 py-2.5">
                <Check className="w-3.5 h-3.5" />
                <span>You are on the private dispatch.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex border-b border-[#F4F0E8]/30 focus-within:border-[#B59A6B] transition-colors"
              >
                <input
                  type="email"
                  required
                  aria-label="Email address for Cellar Dispatch"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 bg-transparent py-2.5 text-sm text-[#F4F0E8] placeholder:text-[#8E867B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[10px] uppercase tracking-[0.26em] text-[#B59A6B] hover:text-[#F4F0E8] px-2 transition-colors cursor-pointer"
                >
                  Join →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="py-10 md:py-14 select-none">
          <div className="font-serif font-light text-center tracking-[0.14em] leading-[0.82] text-[clamp(3.6rem,15.5vw,15rem)] text-[#F4F0E8]/[0.92]">
            AURELIA
          </div>
        </div>

        <div className="pt-6 border-t border-[#F4F0E8]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-[#8E867B]">
          <span>© {CURRENT_YEAR} Aurelia Dining Group</span>
          <span>concierge@aurelia-nyc.com</span>
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, "#top")}
            className="text-[#F4F0E8]/75 hover:text-[#B59A6B] transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
