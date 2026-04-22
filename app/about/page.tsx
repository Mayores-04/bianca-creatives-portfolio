import Image from "next/image";
import NavThemeSetter from "../../components/ui/NavThemeSetter";
import Marquee from "../../components/ui/Marquee";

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
      <Marquee text={"ANGELIKA BIANCA UPAO"} />
    </div>
  );
}
