"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

type MarqueeProps = {
  text: string;
};

function MarqueeTrack({
  text,
  trackRef,
}: {
  text: string;
  trackRef: React.RefObject<HTMLDivElement | null>;
}) {
  const content = (
    <>
      <span className="inline-block shrink-0 pr-16 text-[clamp(48px,9vw,160px)] leading-[0.85] text-white">
        {text}&nbsp;&nbsp;&nbsp;{text}&nbsp;&nbsp;&nbsp;
      </span>
      <span className="inline-block shrink-0 pr-16 text-[clamp(48px,9vw,160px)] leading-[0.85] text-white">
        {text}&nbsp;&nbsp;&nbsp;{text}&nbsp;&nbsp;&nbsp;
      </span>
      <span className="inline-block shrink-0 pr-16 text-[clamp(48px,9vw,160px)] leading-[0.85] text-white">
        {text}&nbsp;&nbsp;&nbsp;{text}&nbsp;&nbsp;&nbsp;
      </span>
    </>
  );

  return (
    <div
      ref={trackRef}
      className="flex w-max will-change-transform [transform:translate3d(0,0,0)]"
    >
      <div className="flex shrink-0">{content}</div>
      <div className="flex shrink-0">{content}</div>
    </div>
  );
}

export default function Marquee({ text }: MarqueeProps) {
  const topRef = useRef<HTMLDivElement | null>(null);
  const midRef = useRef<HTMLDivElement | null>(null);
  const botRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];

    const setup = (el: HTMLDivElement | null, duration: number) => {
      if (!el) return;

      const distance = el.scrollWidth / 2;
      if (!distance) return;

      gsap.set(el, {
        x: -distance,
        force3D: true,
      });

      const tween = gsap.to(el, {
        x: 0,
        duration,
        ease: "none",
        repeat: -1,
        force3D: true,
        modifiers: {
          x: (value) => {
            const current = parseFloat(value);
            const wrapped = ((current + distance) % distance) - distance;
            return `${wrapped}px`;
          },
        },
      });

      tweens.push(tween);
    };

    setup(topRef.current, 80);
    setup(midRef.current, 90);
    setup(botRef.current, 100);

    return () => tweens.forEach((t) => t.kill());
  }, [text]);

  return (
    <div className="absolute bottom-0 left-0 w-full h-40 lg:h-48 overflow-hidden bg-gradient-to-r from-[#942446] to-[#fa96c6]">
      {/* subtle overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.04) 100%), repeating-linear-gradient(90deg, transparent 0 120px, rgba(255,255,255,0.02) 120px 240px)",
        }}
      />

      {/* rotated marquee */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="relative w-[200%] lg:w-[180%] h-[380px]"
          style={{
            transformOrigin: "center",
            transform: "rotate(-10deg) translate(-4%,-14%)",
          }}
        >
          <div className="relative w-full font-extrabold whitespace-nowrap [font-family:var(--font-bebas),sans-serif]">
            {/* TOP */}
            <div className="absolute w-full opacity-60">
              <MarqueeTrack text={text} trackRef={topRef} />
            </div>

            {/* MID */}
            <div className="absolute w-full opacity-35 translate-y-[140px]">
              <MarqueeTrack text={text} trackRef={midRef} />
            </div>

            {/* BOT */}
            <div className="absolute w-full opacity-10 translate-y-[280px]">
              <MarqueeTrack text={text} trackRef={botRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
