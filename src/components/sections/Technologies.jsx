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
import SectionTitle from "../ui/SectionTitle";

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


export default function Technologies() {
  return (
    <section
      id="technologies"
      className="relative bg-[#090B16] py-24 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative container-nd px-4 sm:px-6 lg:px-10">
        <SectionTitle
          eyebrow="Our Stack"
          title="Tools we build with"
          description="A focused, modern toolkit for building websites and apps that are fast, scalable, and maintainable."
        />

        <div className="mt-10 sm:mt-14 flex flex-wrap justify-center gap-3 sm:gap-4">
          {stack.map((tech) => (
            <TechPill key={tech.name} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TechPill({ tech }) {
  return (
    <div className="group relative flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-white/[0.07] cursor-default">
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
        style={{ background: `${tech.color}15` }}
      />

      {/* Icon */}
      <span
        className="relative z-10 text-lg sm:text-xl transition-transform duration-300 group-hover:scale-110"
        style={{ color: tech.color }}
      >
        {tech.icon}
      </span>

      {/* Name */}
      <span className="relative z-10 text-xs sm:text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
        {tech.name}
      </span>
    </div>
  );
}
