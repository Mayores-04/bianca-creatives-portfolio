import React from "react";

type Props = {
  text: string;
  columns?: number;
  rows?: number;
  baseDuration?: number;
};

export default function VerticalMarquee({
  text,
  columns = 3,
  rows = 20,
  baseDuration = 20,
}: Props) {
  return (
    <div
      className="absolute inset-y-0 right-0 w-4/5 overflow-hidden pointer-events-none flex items-stretch"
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
          className="flex-1 overflow-hidden flex justify-center"
          style={{ opacity: 1 - col * 0.2 }}
        >
          <div
            className="flex flex-col"
            style={{
              animation: `marqueeUp ${baseDuration + col * 2}s linear infinite`,
              willChange: "transform",
            }}
          >
            {Array.from({ length: rows }).map((_, row) => (
              <span
                key={row}
                className="font-extrabold uppercase"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  fontSize: "clamp(4.4rem, 16vw, 12rem)",
                  fontFamily:
                    "var(--font-bebas), var(--font-heading), sans-serif",
                  letterSpacing: "0.08em",
                  color: "transparent",
                  WebkitTextStroke: "3px rgba(255,255,255,0.9)",
                  lineHeight: "1",
                  paddingInline: "0.3rem 0",
                  whiteSpace: "pre",
                }}
              >
                {text}
                {"\u00A0\u00A0"}
                {text}
              </span>
            ))}
          </div>
        </div>
      ))}

      <style>{`
        @keyframes marqueeUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  );
}
