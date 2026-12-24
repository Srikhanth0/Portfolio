"use client";

import dynamic from 'next/dynamic';

const CardStack = dynamic(() => import("@/components/ui/card-stack").then(mod => mod.CardStack), {
  ssr: false,
});
import { SITE_CONSTANTS } from "@/data/constants";
import { certificatesData } from "@/data/certificates";
import type { Certificate } from "@/types";
import { useDevice } from "@/hooks/useDevice";
import Link from "next/link";
import { Award } from "lucide-react";

export default function CertificatesSection() {
  const { isMobile, isTablet } = useDevice();
  
  const cardWidth = isMobile ? 300 : isTablet ? 380 : 450;
  const cardHeight = isMobile ? 220 : isTablet ? 280 : 320;
  const spreadDeg = isMobile ? 45 : 60;
  return (
    <section id="certificates" className="relative w-full py-16 md:py-24 px-[clamp(16px,3vw,48px)] bg-[#121212] flex flex-col items-center justify-center overflow-hidden">
      <h2 className="text-white font-bold uppercase mb-8 md:mb-16 text-center z-10" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
        CERTIFICATES
      </h2>
      
      <div className="w-full max-w-[1440px] mx-auto z-10">
        <CardStack
          items={certificatesData}
          initialIndex={0}
          maxVisible={5}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          spreadDeg={spreadDeg}
          autoAdvance={false}
          showDots={true}
          renderCard={(item) => {
            const { wide, issuer } = item as Certificate;
            return (
              <div className={`flex h-full w-full bg-[#1E1E1E] text-white ${wide ? "flex-col gap-3 p-4" : "items-center gap-4 p-5 md:gap-5 md:p-6"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- small local badge */}
                <img src={item.imageSrc} alt="" draggable={false} className={wide ? "min-h-0 flex-1 rounded-md bg-white object-contain" : "w-[42%] shrink-0 object-contain"} />
                <div className="min-w-0">
                  <p className="text-base md:text-lg font-semibold leading-snug tracking-normal">{item.title}</p>
                  <p className="mt-1 text-sm font-normal tracking-normal text-white/70">{issuer}</p>
                </div>
              </div>
            );
          }}
          className="mx-auto"
        />
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-12 z-10">
        <Link
          href={SITE_CONSTANTS.socials.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-gray-200 text-black rounded-full font-semibold text-base tracking-normal transition-colors"
        >
          <Award className="w-4 h-4" />
          Verify on Credly
        </Link>
        <Link
          href={SITE_CONSTANTS.socials.googleSkills}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-6 py-3 ring-1 ring-inset ring-white/40 hover:bg-white hover:text-black text-white rounded-full font-semibold text-base tracking-normal transition-colors"
        >
          <Award className="w-4 h-4" />
          Google Skills profile
        </Link>
      </div>
    </section>
  );
}
