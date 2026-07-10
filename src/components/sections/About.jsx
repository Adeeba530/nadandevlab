import { FiMessageSquare, FiClock, FiTarget, FiCode } from "react-icons/fi";
import { SiReact, SiNodedotjs, SiFigma } from "react-icons/si";
import { HiOutlineSparkles } from "react-icons/hi";

const features = [
  { icon: <FiMessageSquare size={18} />, title: "Clear Communication", text: "You always know project status." },
  { icon: <FiClock size={18} />, title: "On-Time Delivery", text: "We follow strict milestones." },
  { icon: <FiTarget size={18} />, title: "Goal-Oriented Build", text: "Every decision serves your goals." },
  { icon: <FiCode size={18} />, title: "Clean & Scalable", text: "Built to grow with your business." },
];

const skills = [
  { icon: <SiReact size={15} />, label: "Website Development", value: 95 },
  { icon: <SiNodedotjs size={15} />, label: "App Development", value: 90 },
  { icon: <SiFigma size={15} />, label: "UI / UX Design", value: 88 },
];

const stats = [
  { value: "50+", label: "Projects" },
  { value: "100%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-[#090B16] py-24 overflow-hidden">

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 grid items-center gap-10 sm:gap-14 md:grid-cols-2">

        {/* ── LEFT ── */}
        <div>
          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 sm:px-4 py-1.5">
            <HiOutlineSparkles className="text-purple-400" size={13} />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-purple-300">
              About Us
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold leading-[1.15] text-white mb-5">
            A small dev lab focused on
            <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
              {" "}websites & apps
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] leading-[1.8] text-slate-300 mb-3">
            Nadan Dev Lab builds custom websites and mobile applications for
            businesses that want a strong digital presence that actually performs.
            We handle everything — design, development, and deployment — under one roof.
          </p>

          <p className="text-xs sm:text-sm leading-[1.8] text-slate-400 mb-10">
            No bloated process, no generic templates. Every project is planned
            around your goals and built with clean, scalable code.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map(({ icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/[0.08]"
              >
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white">
                  {icon}
                </div>
                <div>
                  <p className="text-xs sm:text-[13px] font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-xs leading-[1.5] text-slate-400">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-purple-600/15 blur-[120px]" />

          <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8 backdrop-blur-xl">

            {/* Card header */}
            <div className="mb-7 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold text-white">Our Expertise</h3>
              <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1 text-[11px] font-medium text-purple-300">
                2025 Skills
              </span>
            </div>

            {/* Skill bars */}
            <div className="space-y-6">
              {skills.map(({ icon, label, value }) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-xs sm:text-sm">
                    <span className="flex items-center gap-2 text-slate-300 font-medium">
                      <span className="text-purple-400">{icon}</span>
                      {label}
                    </span>
                    <span className="font-semibold text-purple-300">{value}%</span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-sky-400 relative"
                      style={{ width: `${value}%` }}
                    >
                      <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_8px_3px_rgba(168,85,247,0.7)]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-7 h-px bg-white/[0.06]" />

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] py-3 text-center transition-all duration-300 hover:border-purple-500/25 hover:bg-purple-500/[0.08]"
                >
                  <p className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-purple-300 to-sky-300 bg-clip-text text-transparent">
                    {value}
                  </p>
                  <p className="mt-0.5 ttext-[9px] sm:text-[10px] font-medium uppercase tracking-wider text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}