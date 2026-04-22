import Image from "next/image";
import NavThemeSetter from "../../components/ui/NavThemeSetter";

export default function About() {
  return (
    <div className="h-screen w-full bg-white relative overflow-hidden">
      <NavThemeSetter theme="on-white" />
      <div className="max-w-[1400px] mx-auto px-8 h-full">
        <div className="grid grid-cols-12 gap-6 items-center h-full">
          {/* Column 1: Intro / Description */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-center h-full">
            <p
              className="text-lg lg:text-xl mb-2 italic text-gray-700"
              style={{ fontFamily: "var(--font-script), cursive" }}
            >
              Introduction
            </p>

            <h1
              className="text-[10vw] lg:text-[150px] leading-[0.9] font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-[#942446] to-[#fa96c6] uppercase"
              style={{ fontFamily: "Impact, var(--font-heading), sans-serif" }}
            >
              HELLO
            </h1>

            <h2 className="text-2xl lg:text-4xl font-extrabold tracking-wider text-[#942446] mt-4 uppercase">
              I AM ANGELIKA BIANCA UPAO
            </h2>

            <p className="mt-6 text-sm lg:text-base text-gray-700 max-w-[55ch]">
              A dedicated and reliable video and graphics designer who
              approaches every project with creativity, attention to detail, and
              professionalism. I work efficiently under deadlines, communicate
              clearly with clients and team members, and stay adaptable to
              feedback to ensure the best results.
            </p>
          </div>

          {/* Column 2: Portrait Image - full-bottom, no bg or padding */}
          <div className="col-span-12 lg:col-span-4 flex items-end justify-center h-full">
            <div className="relative z-10 w-[320px] lg:w-[460px] flex items-end justify-center h-full">
              <Image
                src="/personalpic/biancahomepagepic.png"
                alt="Angelika Bianca Upao"
                width={900}
                height={1300}
                priority
                style={{
                  height: "calc(100vh - 40px)",
                  width: "auto",
                  objectFit: "cover",
                }}
                className="select-none"
              />
            </div>
          </div>

          {/* Column 3: Skills boxes */}
          <div className="col-span-12 lg:col-span-3 flex items-center justify-center h-full">
            <div className="w-full max-w-[300px] flex flex-col items-center justify-center gap-6">
              <div className="grid grid-cols-2 gap-4">
                {/* Software Skills box */}
                <div
                  className="rounded-lg overflow-hidden border-2"
                  style={{ borderColor: "#942446" }}
                >
                  <div
                    className="text-white text-sm font-extrabold text-center py-2"
                    style={{ background: "#f59bb7" }}
                  >
                    SOFTWARE SKILLS
                  </div>
                  <div className="bg-white p-4 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-3">
                      <img
                        src="/assets/toolsnobg.png"
                        alt="tools"
                        className="w-10 h-10 object-contain"
                      />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                    </div>
                  </div>
                </div>

                {/* AI Tools Skills box */}
                <div
                  className="rounded-lg overflow-hidden border-2"
                  style={{ borderColor: "#942446" }}
                >
                  <div
                    className="text-white text-sm font-extrabold text-center py-2"
                    style={{ background: "#f59bb7" }}
                  >
                    AI TOOLS SKILLS
                  </div>
                  <div className="bg-white p-4 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Skills */}
              <div className="w-full flex justify-center">
                <div
                  className="w-full max-w-[220px] rounded-lg overflow-hidden border-2"
                  style={{ borderColor: "#942446" }}
                >
                  <div
                    className="text-white text-sm font-extrabold text-center py-2"
                    style={{ background: "#f59bb7" }}
                  >
                    OTHER SKILLS
                  </div>
                  <div className="bg-white p-4 flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                      <div className="w-10 h-10 bg-gray-100 rounded-md" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom banner with gradient background and rotated 3-layer marquee text */}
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
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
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
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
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
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
                    <span className="marq-item">
                      ANGELIKA BIANCA UPAO&nbsp;&nbsp;&nbsp;
                    </span>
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

          @keyframes marqueeTop {
            0% { transform: translate3d(-50%,0,0); }
            100% { transform: translate3d(0,0,0); }
          }
          @keyframes marqueeMid {
            0% { transform: translate3d(-50%,0,0); }
            100% { transform: translate3d(0,0,0); }
          }
          @keyframes marqueeBot {
            0% { transform: translate3d(-50%,0,0); }
            100% { transform: translate3d(0,0,0); }
          }
        `}</style>
      </div>
    </div>
  );
}
