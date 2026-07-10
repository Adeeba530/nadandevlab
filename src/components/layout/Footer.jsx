import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FiLinkedin, FiInstagram, FiFacebook } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo/logo.png";

const quickLinks = [
  "Home",
  "About",
  "Services",
  "Technologies",
  "Projects",
  "Contact",
];

const contactInfo = [
  {
    icon: <Mail size={18} />,
    value: "nadanmarketersltd@gmail.com",
    href: "mailto:nadanmarketersltd@gmail.com",
  },
  {
    icon: <FaWhatsapp size={18} />,
    value: "+92 309 0794620",
    href: "https://wa.me/923090794620",
  },
  {
    icon: <MapPin size={18} />,
    value: "Near Haider Stadium, Khadimabad Colony, Bahawalnagar, Pakistan",
    href: null,
  },
];

const socials = [
  {
    icon: <FiFacebook size={16} />,
    href: "https://www.facebook.com/nadanmarketers?checkpoint_src=1501092823525282",
  },
  {
    icon: <FiInstagram size={16} />,
    href: "https://www.instagram.com/nadanmarketers",
  },
  {
    icon: <FiLinkedin size={16} />,
    href: "https://www.linkedin.com/company/nadanmarketers",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#090B16] overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20">
        {/* Top CTA strip */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl px-5 sm:px-8 py-6 sm:py-8 mb-12 sm:mb-16 text-center md:text-left">
          {" "}
          <div>
            <p className="text-xl font-bold text-white">
              Got a project in mind?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Let's build something great together.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white"
          >
            Get in touch
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Main grid */}
        <div className="grid gap-10 lg:gap-12 md:grid-cols-12 pb-16">
          {" "}
          {/* Brand column */}
          <div className="md:col-span-5 text-center md:text-left">
            <img
              src={logo}
              alt="Nadan Dev Labs"
              className="w-32 sm:w-40 h-auto object-contain mx-auto md:mx-0 drop-shadow-[0_0_10px_rgba(168,85,247,0.25)]"
            />
            <p className="mt-5 text-slate-400 leading-relaxed text-sm max-w-sm mx-auto md:mx-0">
              Nadan Dev Lab builds modern websites, mobile apps, and digital
              products for startups and businesses that want real growth.
            </p>

            {/* Socials */}
            <div className="flex justify-center md:justify-start gap-3 mt-6 flex-wrap">
              {socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:bg-purple-500 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          {/* Quick links */}
          <div className="md:col-span-3 text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-300 mb-5">
              Quick Links
            </p>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-purple-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact — boxed icon style */}
          <div className="md:col-span-4 text-center md:text-left">
            <p className="text-xl font-bold text-white mb-6">
              Ready To Get Started?
            </p>
            <div className="space-y-5">
              {contactInfo.map((c, idx) => {
                const content = (
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 group text-center sm:text-left">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-purple-300 transition-colors duration-200 group-hover:border-purple-500/40 group-hover:bg-purple-500/10">
                      {c.icon}
                    </div>
                    <span className="text-sm text-slate-300 leading-relaxed transition-colors duration-200 group-hover:text-white">
                      {c.value}
                    </span>
                  </div>
                );
                return c.href ? (
                  <a
                    key={idx}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={idx}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          {" "}
          <p className="text-xs text-slate-500">
            © {year} Nadan Dev Lab. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs text-slate-500">
            <a
              href="#"
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-purple-400 transition-colors duration-200"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
