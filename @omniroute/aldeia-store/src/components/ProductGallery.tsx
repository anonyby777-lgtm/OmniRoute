"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: Props) {
  const [active, setActive] = useState(0);
  const main = images[active] ?? images[0];

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-3">
      <ol className="flex sm:flex-col gap-2">
        {images.map((src, i) => (
          <li key={src + i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagem ${i + 1}`}
              aria-current={active === i}
              className={[
                "relative block h-16 w-16 sm:h-20 sm:w-20 bg-ink/5 border",
                active === i ? "border-ink" : "border-transparent hover:border-ink/30",
              ].join(" ")}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ol>
      <div className="relative flex-1 aspect-[3/4] bg-ink/5">
        <Image
          src={main}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
