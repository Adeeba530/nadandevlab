import Button from "../ui/Button";
import { HiOutlineSparkles } from "react-icons/hi";
import { FiCheckCircle } from "react-icons/fi";

const highlights = [
  "Free consultation call",
  "Fixed timeline & budget",
  "Post-launch support",
];

export default function CTA() {
  return (
    <section
      id="contact-cta"
      className="relative bg-[#090B16] py-24 overflow-hidden"
    >
      {/* Background glows — same as About */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10 md:p-14 backdrop-blur-xl">
          {/* inner glow */}
          <div className="absolute inset-0 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />

          <div className="relative grid items-center gap-10 sm:gap-14 md:grid-cols-2">
            {/* ── LEFT ── */}
            <div>
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3 sm:px-4 py-1.5">
                <HiOutlineSparkles className="text-purple-400" size={13} />
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-purple-300">
                  Let's Talk
                </span>
              </div>

              {/* Heading */}
              <h2 className="mb-5 text-3xl sm:text-4xl md:text-[42px] font-extrabold leading-[1.15] text-white">
                Ready to build your
                <span className="bg-gradient-to-r from-purple-400 to-sky-400 bg-clip-text text-transparent">
                  {" "}
                  website or app?
                </span>
              </h2>

              <p className="text-sm sm:text-[15px] leading-[1.8] text-slate-300 mb-3">
                Tell us about your idea and we'll turn it into a real product —
                design, development, and deployment handled end-to-end.
              </p>

              <p className="text-xs sm:text-sm leading-[1.8] text-slate-400 mb-8">
                Usually we respond within 24 hours.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Button
                  href="#contact"
                  className="!w-full sm:!w-auto !px-6 sm:!px-8 !py-3.5 !rounded-full !bg-gradient-to-r !from-purple-600 !to-fuchsia-500 hover:scale-105 transition"
                >
                  Start a Project
                </Button>

                <Button
                  href="#services"
                  variant="secondary"
                  className="!w-full sm:!w-auto !px-6 sm:!px-8 !py-3.5 !rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-lg"
                >
                  View Services
                </Button>
              </div>
            </div>

            {/* ── RIGHT ── */}
            <div className="grid gap-3 sm:gap-4">
              {highlights.map((text) => (
                <div
                  key={text}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-purple-500/[0.08]"
                >
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white">
                    <FiCheckCircle size={18} />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-200">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
