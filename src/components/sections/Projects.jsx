import { HiOutlineSparkles } from "react-icons/hi";
import { FiGlobe, FiSmartphone, FiLayers } from "react-icons/fi";
import dashboardImg from "../../assets/images/dashboard.png";
import mobileImg from "../../assets/images/mobile.png";

import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiFlutter,
  SiFirebase,
  SiTypescript,
  SiMongodb,
} from "react-icons/si";

const services = [
  {
    icon: <FiGlobe size={18} />,
    title: "Website Development",
    text: "Modern, responsive websites with clean code and exceptional performance.",
  },
  {
    icon: <FiSmartphone size={18} />,
    title: "App Development",
    text: "Cross-platform mobile applications built for Android & iOS.",
  },
  {
    icon: <FiLayers size={18} />,
    title: "UI / UX Design",
    text: "Beautiful user experiences with modern interfaces and smooth interactions.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#090B16] py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 sm:gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        {/* LEFT */}
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 sm:px-4 py-2">
            <HiOutlineSparkles className="text-purple-400" size={14} />
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
              Our Projects
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
            Building
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              {" "}
              Digital Products
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm sm:text-[15px] leading-8 text-slate-300">
            We transform ideas into modern websites, scalable web applications
            and mobile apps using the latest technologies. Every solution is
            designed for speed, security and long-term growth.
          </p>

          <div className="mt-8 sm:mt-10 space-y-4 sm:space-y-5">
            {services.map((item) => (
              <div
                key={item.title}
                className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/10"
              >
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-7 text-slate-400">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          {/* Website Development Card */}
          <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/30">
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0E1120]">
              {/* Browser Bar */}
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                <span className="h-3 w-3 rounded-full bg-green-400"></span>
                <div className="ml-3 flex-1 flex items-center gap-2 rounded-md bg-white/5 px-3 py-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-400"></div>
                  <div className="h-2 w-32 rounded-full bg-white/10"></div>
                </div>
              </div>

              {/* Real dashboard screenshot */}
              <img
                src={dashboardImg}
                alt="Dashboard preview"
                className="w-full h-auto object-cover"
              />
            </div>

            <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
              Website Development
            </span>

            <h3 className="mt-4 text-xl sm:text-2xl font-bold text-white">
              Modern Business Websites
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-400">
              Responsive, SEO-friendly and high-performance websites built with
              modern technologies and scalable architecture.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiReact className="text-sky-400" />
                <span className="text-xs text-slate-300">React</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiNextdotjs className="text-white" />
                <span className="text-xs text-slate-300">Next.js</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiTailwindcss className="text-cyan-400" />
                <span className="text-xs text-slate-300">Tailwind CSS</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiNodedotjs className="text-green-500" />
                <span className="text-xs text-slate-300">Node.js</span>
              </div>
            </div>
          </div>

          {/* Mobile App Card */}
          <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-sky-500/30">
            <div className="mb-6 relative">
              {/* Glow effect — contained */}
              <div className="absolute -inset-4 bg-sky-500/20 blur-[60px] rounded-full pointer-events-none overflow-hidden"></div>

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1120] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                {/* Browser Bar */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400"></span>
                  <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                  <span className="h-3 w-3 rounded-full bg-green-400"></span>
                  <div className="ml-3 flex-1 flex items-center gap-2 rounded-md bg-white/5 px-3 py-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-400"></div>
                    <div className="h-2 w-32 rounded-full bg-white/10"></div>
                  </div>
                </div>

                {/* Mobile image — bigger, fills width */}
                <div className="flex justify-center py-4 bg-[#0E1120]">
                  <img
                    src={mobileImg}
                    alt="Mobile app preview"
                    className="h-[260px] sm:h-[340px] lg:h-[420px] w-auto"
                  />
                </div>
              </div>
            </div>

            <span className="rounded-full bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
              App Development
            </span>

            <h3 className="mt-4 text-xl sm:text-2xl font-bold text-white">
              Cross Platform Mobile Apps
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-6 sm:leading-7 text-slate-400">
              Beautiful Android & iOS applications designed with performance,
              scalability and user experience in mind.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiFlutter className="text-sky-400" />
                <span className="text-xs text-slate-300">Flutter</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiFirebase className="text-yellow-400" />
                <span className="text-xs text-slate-300">Firebase</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiTypescript className="text-blue-500" />
                <span className="text-xs text-slate-300">TypeScript</span>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1.5 sm:py-2">
                <SiMongodb className="text-green-500" />
                <span className="text-xs text-slate-300">MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
