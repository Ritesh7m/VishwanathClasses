"use client";

import Carousel from "@/components/ui/carousel";
import { urlFor } from "@/lib/sanity.image";
import type { HeroPoster } from "@/lib/queries";

interface CarouselDemoProps {
  posters: HeroPoster[];
}

const LOCAL_SLIDES = [
  { src: "/images/heroImg1.jpeg" },
  { src: "/images/heroImg2.jpeg" },
  { src: "/images/heroImg3.jpeg" },
  { src: "/images/heroImg4.jpeg" },
];

export default function CarouselDemo({ posters }: CarouselDemoProps) {
  const slides =
    posters && posters.length > 0
      ? posters.map((p) => ({
          src: urlFor(p.image).width(800).height(800).fit("crop").auto("format").url(),
          title: p.altText,
        }))
      : LOCAL_SLIDES;

  return (
    <div className="relative overflow-hidden w-full h-full py-20">
      <Carousel slides={slides} />
    </div>
  );
}
