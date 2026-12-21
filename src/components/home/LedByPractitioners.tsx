"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { practitionersTeam } from "@/data/practitioners-team";

const founders = practitionersTeam.slice(0, 1);

export function LedByPractitioners() {
  return (
    <section
      id="led-by-practitioners"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-14 md:py-16 border-b border-border font-sans"
    >
      <div className="relative z-[1] mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="w-full text-left">
            {/* Eyebrow */}
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B59439]">
              Leadership
            </p>

            {/* Title */}
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#101C30] sm:text-3xl lg:text-[1.875rem]">
              Led by practitioners
            </h2>

            {/* Main Statement */}
            <p className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-[#101C30] max-w-4xl">
              Vertara was started by people who have built capability centres from the inside, at a Big 4 firm and at one of the world&apos;s largest mining companies. We&apos;ve sat in the client&apos;s chair. We know what it&apos;s like to defend a business case to the board, hire the first leader, find the right office and keep a new team on track in year two. That&apos;s the experience we bring to every client.
            </p>

            {/* Neha Profile + Read More CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 max-w-4xl">
              {founders.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-[#101C30]/10 bg-[#2F3F34]">
                    {person.image ? (
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        sizes="96px"
                        className={`object-cover grayscale ${person.imagePosition || "object-center"}`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-lg font-bold text-white">
                        {person.initials}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-[#101C30] leading-snug">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#B59439]">
                      {person.role}
                    </p>
                  </div>
                </div>
              ))}

              <div className="shrink-0">
                <Link
                  href="/about#leadership"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2F3F34] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#233027] hover:shadow-md"
                >
                  <span>See more practitioners</span>
                  <span className="text-sm leading-none">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
