import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white ">
      <div className="flex h-full w-full items-stretch">
        {/* Left content area (60%) */}
        <main className="w-[60%] relative px-8 lg:px-16 py-16">
          <div className="max-w-[1100px]">
            <div className="relative">
              <h1
                className="w-full text-[12vw] lg:text-[220px] leading-[1] text-center font-extrabold uppercase bg-clip-text text-transparent bg-gradient-to-t from-[#fa96c6] to-[#942446] tracking-[0.03em] lg:tracking-[0.01em]"
                style={{
                  fontFamily: "Impact, var(--font-heading), sans-serif",
                }}
              >
                PORTFOLIO
              </h1>

              <h2
                className="w-full absolute text-center left-0 -bottom-8 lg:-bottom-16 text-4xl lg:text-[100px] leading-[1] font-normal text-black/90 tracking-[0.02em]"
                style={{
                  fontFamily: '"Eyesome Script", var(--font-script), cursive',
                  letterSpacing: "0.02em",
                }}
              >
                Angelika Bianca Upao
              </h2>
            </div>

            <div className="mt-12 w-full flex justify-center items-center h-full ">
              <div className="w-[320px] sm:w-[320px] lg:w-[400px]">
                <Image
                  src="/assets/toolsnobg.png"
                  alt="Tools and software icons"
                  width={720}
                  height={720}
                  className="object-contain w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </main>

        {/* Right sidebar (40%) */}
        <aside className="w-[40%] relative flex items-center justify-center overflow-visible">
          <div className="absolute inset-0 bg-gradient-to-l from-[#fa96c6] to-[#942446]"></div>

          <div
            className="absolute inset-y-0 right-0 w-4/5 overflow-hidden pointer-events-none flex items-stretch"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, black 20%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.45) 65%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, black 20%, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.45) 65%, transparent 100%)",
            }}
          >
            {Array.from({ length: 3 }).map((_, col) => (
              <div
                key={col}
                className="flex-1 overflow-hidden flex justify-center"
                style={{ opacity: 1 - col * 0.2 }}
              >
                <div
                  className="flex flex-col"
                  style={{
                    animation: `marqueeUp ${20 + col * 2}s linear infinite`,
                    willChange: "transform",
                  }}
                >
                  {Array.from({ length: 20 }).map((_, row) => (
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
                      {"ANGELIKA BIANCA\u00A0\u00A0"}
                      {"ANGELIKA BIANCA"}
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

          <div className="relative z-10 w-full flex items-center justify-center overflow-visible">
            <Image
              src="/personalpic/biancahomepagepic.png"
              alt="Angelika Bianca Upao"
              width={1000}
              height={1700}
              priority
              style={{
                height: "100vh",
                width: "auto",
                objectFit: "cover",
                transform: "translateX(-23rem)",
              }}
              className="select-none"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
