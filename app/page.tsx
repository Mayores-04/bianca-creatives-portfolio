import Image from "next/image";
import VerticalMarquee from "../components/ui/VerticalMarquee";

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

          <VerticalMarquee text={"ANGELIKA BIANCA"} baseDuration={800} />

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
