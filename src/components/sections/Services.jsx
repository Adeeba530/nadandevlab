import { FiGlobe, FiSmartphone, FiCheck } from "react-icons/fi";
import SectionTitle from '../ui/SectionTitle'
import Card from '../ui/Card'

const services = [
  {
    icon: <FiGlobe size={24} />,
    title: 'Website Development',
    desc: 'Custom, responsive websites built with modern frameworks — from landing pages to full business platforms.',
    features: [
      'Business & portfolio sites',
      'E-commerce stores',
      'Web apps & dashboards',
      'SEO-friendly structure',
    ],
  },
  {
    icon: <FiSmartphone size={24} />,
    title: 'App Development',
    desc: 'Native-feel mobile apps for Android and iOS, designed around real user flows and built to scale.',
    features: [
      'Android & iOS apps',
      'Cross-platform builds',
      'API integration',
      'App store deployment',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-[#090B16] py-24 overflow-hidden">

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

     <div className="relative container-nd px-4 sm:px-6 lg:px-10">

        <SectionTitle
          eyebrow="What We Do"
          title="Two services. Done properly."
          description="We keep our focus narrow so both services get full attention — no half-built websites or rushed apps."
        />

        {/* Cards */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((s) => (
            <Card
              key={s.title}
              className="group relative !p-0 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:shadow-[0_24px_64px_rgba(124,58,237,.18)]"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

          <div className="p-5 sm:p-8 lg:p-10">

                {/* Icon */}
                <div className="mb-5 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white shadow-[0_8px_24px_rgba(124,58,237,.35)]">
                  {s.icon}
                </div>

                {/* Title */}
                <h3 className="mb-3 text-lg sm:text-xl font-bold text-white">
                  {s.title}
                </h3>

                {/* Desc */}
                <p className="mb-8 text-sm sm:text-[15px] leading-[1.8] text-slate-400">
                  {s.desc}
                </p>

                {/* Divider */}
                <div className="mb-6 h-px bg-white/[0.06]" />

                {/* Features */}
                <ul className="space-y-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                      <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/20">
                        <FiCheck size={11} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

              </div>

              {/* Bottom glow on hover */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-32 w-48 rounded-full bg-purple-600/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}