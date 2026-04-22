import React from "react";

type MarqueeProps = {
  text: string;
};

export default function Marquee({ text }: MarqueeProps) {
  return (
    <div className="absolute bottom-0 left-0 w-full h-40 lg:h-48 bg-gradient-to-r from-[#942446] to-[#fa96c6] overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.04) 100%), repeating-linear-gradient(90deg, transparent 0 120px, rgba(255,255,255,0.02) 120px 240px)",
        }}
      />

      {/* Rotated text overlay only — keeps the gradient background intact */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div
          className="relative left-0 w-[200%] lg:w-[180%]"
          style={{
            transformOrigin: "center center",
            transform: "rotate(-10deg) translate(-4%,-14%)",
            height: "380px",
          }}
        >
          {/* three stacked marquee layers */}
          <div className="relative w-full">
            <div className="absolute left-0 top-0 w-full">
              <div
                className="marquee marquee-top"
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              >
                <div className="marq-inner">
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                </div>
              </div>
            </div>

            <div
              className="absolute left-0 top-0 w-full"
              style={{ transform: "translateY(140px)" }}
            >
              <div
                className="marquee marquee-mid"
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              >
                <div className="marq-inner">
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                </div>
              </div>
            </div>

            <div
              className="absolute left-0 top-0 w-full"
              style={{ transform: "translateY(280px)" }}
            >
              <div
                className="marquee marquee-bot"
                style={{ fontFamily: "var(--font-bebas), sans-serif" }}
              >
                <div className="marq-inner">
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                  <span className="marq-item">{text}&nbsp;&nbsp;&nbsp;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .marquee { font-weight: 800; white-space: nowrap; }
        .marq-inner { display: flex; width: 200%; will-change: transform; }
        .marq-item { font-size: clamp(48px, 9vw, 160px); line-height: 0.85; color: #ffffff; display: inline-block; padding-right: 4rem; }

        .marquee-top .marq-inner { animation: marqueeTop 20s linear infinite; animation-delay: -10s; animation-fill-mode: both; }
        .marquee-mid .marq-inner { animation: marqueeMid 26s linear infinite; animation-delay: -13s; animation-fill-mode: both; }
        .marquee-bot .marq-inner { animation: marqueeBot 34s linear infinite; animation-delay: -17s; animation-fill-mode: both; }

        .marquee-top { opacity: 0.6; }
        .marquee-mid { opacity: 0.35; }
        .marquee-bot { opacity: 0.12; }

        @keyframes marqueeTop { 0% { transform: translate3d(-50%,0,0); } 100% { transform: translate3d(0,0,0); } }
        @keyframes marqueeMid { 0% { transform: translate3d(-50%,0,0); } 100% { transform: translate3d(0,0,0); } }
        @keyframes marqueeBot { 0% { transform: translate3d(-50%,0,0); } 100% { transform: translate3d(0,0,0); } }
      `}</style>
    </div>
  );
}
