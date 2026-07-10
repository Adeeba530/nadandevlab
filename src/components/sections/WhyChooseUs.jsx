import { FiZap, FiTarget, FiCode, FiMessageSquare } from "react-icons/fi";
import SectionTitle from '../ui/SectionTitle'

const points = [
  {
    icon: <FiZap size={22} />,
    title: 'Fast Turnaround',
    desc: 'Clear timelines and steady progress updates — no disappearing for weeks.',
  },
  {
    icon: <FiTarget size={22} />,
    title: 'Built for Purpose',
    desc: 'Every screen and feature is planned around what your business actually needs.',
  },
  {
    icon: <FiCode size={22} />,
    title: 'Clean Code',
    desc: 'Maintainable code that any developer can understand and extend easily.',
  },
  {
    icon: <FiMessageSquare size={22} />,
    title: 'Direct Communication',
    desc: 'You talk directly with the team building your product.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="relative bg-[#090B16] py-24 overflow-hidden">

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative container-nd px-4 sm:px-6 lg:px-10">

        <SectionTitle
          eyebrow="Why Nadan Dev Lab"
          title="Why clients choose us"
          description="We focus on clarity, quality, and long-term value — not shortcuts."
        />

        {/* Cards */}
     <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {points.map((p) => (
            <div
              key={p.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-8 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/30 hover:shadow-[0_24px_64px_rgba(124,58,237,.18)]"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Glow blob top right */}
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-purple-600/20 blur-2xl group-hover:bg-purple-500/30 transition-all duration-300" />

              {/* Icon */}
              <div className="relative z-10 mb-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white shadow-[0_8px_24px_rgba(124,58,237,.35)]">
                {p.icon}
              </div>

              {/* Title */}
              <h3 className="relative z-10 mb-3 text-base sm:text-lg font-semibold text-white">
                {p.title}
              </h3>

              {/* Desc */}
              <p className="relative z-10 text-xs sm:text-sm leading-relaxed text-slate-400">
                {p.desc}
              </p>

              {/* Bottom glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-16 w-32 rounded-full bg-purple-600/10 blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Bottom line animation */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-sky-500 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}