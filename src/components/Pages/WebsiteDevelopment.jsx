import { Link } from "react-router-dom";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiFlutter,
  SiFigma,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
// SAHI - FiRocket ki jagah FiSend use karo
import {
  FiMonitor,
  FiShoppingCart,
  FiLayout,
  FiZap,
  FiBook,
  FiRefreshCw,
  FiSearch,
  FiPenTool,
  FiCode,
  FiSend,
} from "react-icons/fi";

const offerings = [
  {
    title: "Business Websites",
    desc: "Professional, fast-loading websites that establish credibility and convert visitors into customers.",
    icon: <FiMonitor size={22} />,
  },
  {
    title: "E-Commerce Stores",
    desc: "Fully functional online stores with secure payments, inventory management, and smooth checkout.",
    icon: <FiShoppingCart size={22} />,
  },
  {
    title: "Web Applications",
    desc: "Custom, scalable web apps with dashboards, user authentication, and real-time data.",
    icon: <FiLayout size={22} />,
  },
  {
    title: "Landing Pages",
    desc: "High-converting single pages built for campaigns, product launches, and lead generation.",
    icon: <FiZap size={22} />,
  },
  {
    title: "CMS & Blogs",
    desc: "Content-managed sites so you can update pages, blog posts, and products without touching code.",
    icon: <FiBook size={22} />,
  },
  {
    title: "Website Redesign",
    desc: "Modernizing outdated sites with better UX, faster performance, and mobile responsiveness.",
    icon: <FiRefreshCw size={22} />,
  },
];

const process = [
  {
    step: "01",
    icon: <FiSearch size={20} />,
    title: "Discovery",
    desc: "We learn about your business, goals, and audience to plan the right solution.",
  },
  {
    step: "02",
    icon: <FiPenTool size={20} />,
    title: "Design",
    desc: "Wireframes and visual design tailored to your brand, reviewed with you at every stage.",
  },
  {
    step: "03",
    icon: <FiCode size={20} />,
    title: "Development",
    desc: "Clean, scalable code built with modern frameworks and best practices.",
  },
  {
    step: "04",
    icon: <FiSend size={20} />,
    title: "Launch & Support",
    desc: "We deploy your site and stay on for updates, fixes, and ongoing support.",
  },
];

const stack = [
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38BDF8" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#68A063" },
  { name: "Express", icon: <SiExpress />, color: "#ffffff" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" },
  { name: "React Native", icon: <TbBrandReactNative />, color: "#61DAFB" },
  { name: "Flutter", icon: <SiFlutter />, color: "#54C5F8" },
  { name: "Figma", icon: <SiFigma />, color: "#F24E1E" },
];

const row1 = stack.slice(0, 5);
const row2 = stack.slice(5, 10);

const stats = [
  { value: "50+", label: "Websites Delivered" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support" },
];

export default function WebsiteDevelopment() {
  return (
    <div className="relative bg-[#090B16] overflow-hidden">
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-purple-700/25 blur-[100px] sm:h-[600px] sm:w-[600px] sm:blur-[140px]" />
          <div className="absolute -right-20 top-40 h-64 w-64 rounded-full bg-blue-600/15 blur-[90px] sm:-right-40 sm:h-96 sm:w-96 sm:blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/5 px-4 py-1.5 backdrop-blur-md sm:px-5 sm:py-2">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-xs font-medium tracking-wide text-purple-200 sm:text-sm">
              Website Development Services
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] text-white sm:mt-8 sm:text-5xl lg:text-6xl xl:text-7xl"
>
            Websites that look great
            <br className="hidden sm:block" />{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              and perform even better
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-slate-300 sm:text-lg sm:leading-8">
            We design and develop modern, responsive websites that help your
            business grow and convert visitors into customers.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#contact"
              className="w-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-8 py-3.5 text-center font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(168,85,247,0.6)] sm:w-auto sm:py-4"
            >
              Get Free Consultation
            </Link>
            <Link
              to="/#projects"
              className="w-full rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-center font-semibold text-white backdrop-blur-lg transition-all duration-300 hover:border-white/20 hover:bg-white/10 sm:w-auto sm:py-4"
            >
              View Our Work
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <h3 className="text-2xl font-bold text-white sm:text-4xl">
                  {s.value}
                </h3>
                <p className="mt-1 text-xs text-slate-400 sm:mt-2 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== What we offer ===== */}
     <section className="relative border-t border-white/5 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-300">
            What we offer
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Websites built for every need
          </h2>

         <div className="mt-12 grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((o) => (
              <div
                key={o.title}
               className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-[0_8px_24px_rgba(124,58,237,.18)]"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_10px_25px_rgba(124,58,237,.35)]">
                  {o.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {o.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {o.desc}
                </p>

                {/* Bottom glow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-20 w-32 rounded-full bg-purple-600/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Process ===== */}
     <section className="relative border-t border-white/5 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-300">
            Our process
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            From idea to launch
          </h2>

         <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <div key={p.step} className="relative">
                {/* Connector line */}
                {i < process.length - 1 && (
                  <div className="absolute top-5 left-12 hidden h-px w-[calc(100%+2rem)] bg-gradient-to-r from-purple-500/30 to-transparent lg:block" />
                )}

                {/* Icon circle */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white shadow-[0_0_20px_rgba(124,58,237,.3)]">
                  {p.icon}
                </div>

                <span className="mt-5 block text-5xl font-extrabold leading-none text-white/10">
                  {p.step}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Tech stack ===== */}
      <section className="relative border-t border-white/5 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-300">
            Technologies
          </p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Tools we build with
          </h2>

          <div className="mt-12 space-y-5">
            <div className="flex flex-wrap justify-center gap-4">
              {row1.map((t) => (
                <TechPill key={t.name} tech={t} />
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {row2.map((t) => (
                <TechPill key={t.name} tech={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative border-t border-white/5 py-16 sm:py-24">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[140px]" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Ready to build your website?
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Let's talk about your project and turn your idea into a live
            website.
          </p>
          <Link
            to="/#contact"
            className="mt-8 inline-block w-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-10 py-4 font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(168,85,247,0.6)] sm:w-auto"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}

function TechPill({ tech }) {
  return (
    <div className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5 sm:py-3.5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:shadow-[0_8px_24px_rgba(124,58,237,.18)]">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Brand color radial glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${tech.color}18, transparent 70%)`,
        }}
      />

      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-6 w-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[14px]"
        style={{ background: tech.color }}
      />

      {/* Icon */}
      <span
        className="relative z-10 text-lg sm:text-xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: tech.color }}
      >
        {tech.icon}
      </span>

      {/* Name */}
      <span className="relative z-10 text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
        {tech.name}
      </span>
    </div>
  );
}
