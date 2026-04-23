"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  text: string;
  columns?: number;
  rows?: number;
  baseDuration?: number;
};

function VerticalColumn({
  text,
  rows,
  trackRef,
}: {
  text: string;
  rows: number;
  trackRef: React.RefObject<HTMLDivElement | null>;
}) {
  const content = Array.from({ length: rows }).map((_, row) => (
    <span
      key={row}
      className="shrink-0 whitespace-pre font-extrabold uppercase text-transparent [writing-mode:vertical-rl] [transform:rotate(180deg)] [font-size:clamp(4.4rem,16vw,12rem)] [font-family:var(--font-bebas),var(--font-heading),sans-serif] [letter-spacing:0.08em] [line-height:1] [padding-inline:0.3rem_0] [-webkit-text-stroke:3px_rgba(255,255,255,0.9)]"
    >
      {text}
      {"\u00A0\u00A0"}
      {text}
    </span>
  ));

  return (
    <div
      ref={trackRef}
      className="flex w-max flex-col will-change-transform [transform:translate3d(0,0,0)]"
    >
      <div className="flex shrink-0 flex-col">{content}</div>
      <div className="flex shrink-0 flex-col">{content}</div>
    </div>
  );
}

export default function VerticalMarquee({
  text,
  columns = 3,
  rows = 20,
  baseDuration = 800,
}: Props) {
  const colRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];

    colRefs.current.forEach((el, i) => {
      if (!el) return;

      const distance = el.scrollHeight / 2;
      if (!distance) return;

      const duration = baseDuration + i * 50;

      gsap.set(el, {
        y: 0,
        force3D: true,
      });

      const tween = gsap.to(el, {
        y: -distance,
        duration,
        ease: "none",
        repeat: -1,
        force3D: true,
        modifiers: {
          y: (value) => {
            const current = parseFloat(value);
            const wrapped = current % distance;
            return `${wrapped}px`;
          },
        },
      });

      tweens.push(tween);
    });

    return () => {
      tweens.forEach((tween) => tween.kill());
    };
  }, [columns, rows, baseDuration, text]);

  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 flex w-4/5 items-stretch overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, black 20%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.45) 65%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, black 20%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.45) 65%, transparent 100%)",
      }}
    >
      {Array.from({ length: columns }).map((_, col) => (
        <div
          key={col}
          className="flex flex-1 justify-center overflow-hidden"
          style={{ opacity: 1 - col * 0.2 }}
        >
          <VerticalColumn
            text={text}
            rows={rows}
            trackRef={{
              get current() {
                return colRefs.current[col];
              },
              set current(value: HTMLDivElement | null) {
                colRefs.current[col] = value;
              },
            }}
          />
        </div>
      ))}
    </div>
  );
}
