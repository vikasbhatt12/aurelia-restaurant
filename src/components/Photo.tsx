"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface PhotoProps extends ImageProps {
  /** Shown only if the file is missing, so we never fall back to unrelated imagery. */
  label?: string;
}

export default function Photo({ label, alt, ...props }: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-end bg-[#22201D] p-4 text-[10px] uppercase tracking-[0.26em] text-[#8E867B]"
      >
        {label ?? "Photograph in development"}
      </div>
    );
  }

  return <Image alt={alt} onError={() => setFailed(true)} {...props} />;
}
