"use client";

interface EmblemProps {
  className?: string;
  framed?: boolean;
}

/**
 * The Aurelia crest — a rotated gold diamond enclosing an architectural "A"
 * and a signature gold ember diamond below the crossbar.
 */
export function AureliaEmblem({
  className = "w-9 h-9",
  framed = true,
}: EmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {framed && (
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          fill="#161513"
          fillOpacity="0.65"
          stroke="#B59A6B"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          className="transition-all duration-500 group-hover:stroke-opacity-90"
        />
      )}
      <polygon
        points="32,8 56,32 32,56 8,32"
        stroke="#B59A6B"
        strokeWidth="1.9"
        className="origin-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.96]"
      />
      <path
        fill="#F4F0E8"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 18.5 L43 42.5 L39.2 42.5 L36.4 36.2 L27.6 36.2 L24.8 42.5 L21 42.5 Z M32 25.2 L35.1 32.8 L28.9 32.8 Z"
      />
      <polygon
        points="32,38.4 34.8,41.2 32,44 29.2,41.2"
        fill="#B59A6B"
        className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "navbar" | "preloader" | "footer";
}

export default function BrandLogo({ variant = "navbar" }: BrandLogoProps) {
  if (variant === "preloader") {
    return (
      <div className="flex flex-col items-center gap-5">
        <AureliaEmblem className="w-16 h-16 sm:w-20 sm:h-20" />
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-serif text-4xl sm:text-6xl tracking-[0.28em] pl-[0.28em] font-light text-[#F4F0E8]">
            AURELIA
          </span>
          <span className="text-[9px] uppercase tracking-[0.38em] pl-[0.38em] text-[#B59A6B]">
            SoHo · New York
          </span>
        </div>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className="flex flex-col items-center select-none">
        <div className="flex items-center gap-6 w-full max-w-md mb-6 md:mb-8">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B59A6B]/45" />
          <AureliaEmblem className="w-11 h-11 md:w-12 md:h-12 shrink-0" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B59A6B]/45" />
        </div>
        <div className="font-serif font-light text-center tracking-[0.14em] leading-[0.82] text-[clamp(3.6rem,15.5vw,15rem)] text-[#F4F0E8]/[0.92]">
          AURELIA
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3.5">
      <AureliaEmblem className="w-9 h-9 md:w-10 md:h-10 shrink-0" />
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="font-serif text-[22px] md:text-[25px] leading-none tracking-[0.24em] text-[#F4F0E8] font-light transition-colors duration-300 group-hover:text-[#F4F0E8]">
            AURELIA
          </span>
          <span className="mt-1 text-[8px] uppercase tracking-[0.34em] text-[#B59A6B]/85 leading-none sm:hidden">
            SoHo · NY
          </span>
        </div>
        <span
          aria-hidden="true"
          className="hidden sm:block w-[1px] h-5 bg-[#B59A6B]/35"
        />
        <span className="hidden sm:inline-block text-[9px] uppercase tracking-[0.32em] text-[#B59A6B]">
          SoHo · NY
        </span>
      </div>
    </div>
  );
}
