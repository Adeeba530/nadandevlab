import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#090B16] pt-28 sm:pt-32 lg:pt-40 pb-24 sm:pb-32 lg:pb-40"
    >
      {/* ================= Background ================= */}

      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[450px] w-[450px] sm:h-[700px] sm:w-[700px] -translate-x-1/2 rounded-full bg-purple-700/30 blur-[140px] animate-[pulse_8s_ease-in-out_infinite]" />

        <div className="absolute -left-40 bottom-0 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-blue-600/20 blur-[120px] animate-[pulse_10s_ease-in-out_infinite]" />

        <div className="absolute -right-40 top-32 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-fuchsia-500/20 blur-[120px] animate-[pulse_9s_ease-in-out_infinite]" />

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#090B16] to-transparent" />
      </div>

      <div className="container-nd relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* ================= Floating Cards ================= */}

        {/* Projects */}

        <div className="hidden lg:block absolute -top-4 left-0 z-10 w-56 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] animate-[float_6s_ease-in-out_infinite]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-white">Projects Shipped</p>

            <span className="text-[11px] text-slate-400">Monthly</span>
          </div>

          <div className="flex items-end gap-2 h-16">
            <div
              className="w-4 rounded-t bg-purple-400"
              style={{ height: "55%" }}
            />

            <div
              className="w-4 rounded-t bg-blue-400"
              style={{ height: "80%" }}
            />

            <div
              className="w-4 rounded-t bg-fuchsia-400"
              style={{ height: "40%" }}
            />

            <div
              className="w-4 rounded-t bg-purple-300"
              style={{ height: "95%" }}
            />

            <div
              className="w-4 rounded-t bg-blue-300"
              style={{ height: "65%" }}
            />
          </div>
        </div>

        {/* Uptime */}

        <div className="hidden lg:block absolute -top-8 right-0 z-10 w-52 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] animate-[float_7s_ease-in-out_infinite_0.5s]">
          <p className="mb-2 text-sm font-semibold text-white">Uptime</p>

          <svg viewBox="0 0 140 50" className="w-full h-12">
            <polyline
              points="0,40 20,32 40,35 60,20 80,24 100,10 120,14 140,4"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <p className="mt-1 text-xs text-slate-400">99.98% this month</p>
        </div>

        {/* Client Rating */}

        <div className="hidden lg:flex absolute top-40 right-0 z-10 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] animate-[float_8s_ease-in-out_infinite_1s]">
          <div
            className="h-14 w-14 rounded-full"
            style={{
              background:
                "conic-gradient(#A78BFA 0% 65%, #60A5FA 65% 88%, #F472B6 88% 100%)",
            }}
          />

          <div>
            <p className="text-sm font-semibold text-white">Client Rating</p>

            <p className="text-xs text-slate-400">4.9 / 5 avg</p>
          </div>
        </div>

        {/* Active Projects */}

        <div className="hidden lg:block absolute bottom-8 right-10 z-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] animate-[float_6.5s_ease-in-out_infinite_0.3s]">
          <p className="text-sm text-slate-400">Active Projects</p>

          <p className="text-3xl font-bold text-white">24+</p>
        </div>

        {/* Traffic */}

        <div className="hidden lg:block absolute bottom-0 left-0 z-10 w-56 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] animate-[float_7.5s_ease-in-out_infinite_0.7s]">
          <p className="mb-2 text-sm font-semibold text-white">
            Traffic Growth
          </p>

          <svg viewBox="0 0 160 50" className="w-full h-14">
            <polyline
              points="0,45 25,30 50,35 75,15 100,22 125,8 160,12"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2"
            />

            <polyline
              points="0,45 25,30 50,35 75,15 100,22 125,8 160,12 160,50 0,50"
              fill="url(#areaFill)"
            />

            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity=".35" />

                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Floating Icon - Code */}
        <div className="hidden lg:flex absolute top-24 left-16 z-10 h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,.35)] animate-[float_5.5s_ease-in-out_infinite]">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-purple-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>

        {/* Floating Icon - Settings */}
        <div className="hidden lg:flex absolute bottom-28 left-64 z-10 h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,.35)] animate-[float_6s_ease-in-out_infinite_1.2s]">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-blue-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82A1.65 1.65 0 0 0 3 12a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10 3.09V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9H19a2 2 0 0 1 0 4h.09a1.65 1.65 0 0 0 1.31 2z" />
          </svg>
        </div>

        {/* ================= Hero Content ================= */}

        <div className="relative z-20 mx-auto w-full max-w-3xl text-center">
          {/* Badge */}

          <div className="relative inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 overflow-hidden rounded-full border border-purple-500/30 bg-white/5 px-3 sm:px-5 py-2 backdrop-blur-xl">
            <div className="flex -space-x-2">
              <span className="h-6 w-6 rounded-full border-2 border-[#090B16] bg-purple-400"></span>
              <span className="h-6 w-6 rounded-full border-2 border-[#090B16] bg-blue-400"></span>
              <span className="h-6 w-6 rounded-full border-2 border-[#090B16] bg-fuchsia-400"></span>
            </div>

            <span className="text-xs sm:text-sm font-medium tracking-wide text-center text-purple-200">
              Trusted By Businesses Worldwide
            </span>

            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shimmer_3.5s_linear_infinite]" />
          </div>

          {/* Heading */}

          <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:leading-[1.1] !text-white text-sm sm:text-base sm:text-5xl lg:text-7xl">
            Build Powerful
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradientShift_6s_linear_infinite]">
              Websites & Apps
            </span>
          </h1>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-xl sm:max-w-2xl text-base leading-7 sm:leading-8 text-slate-300 sm:text-lg lg:text-xl">
            We create premium websites, scalable web applications and mobile
            apps that help startups, businesses and brands grow faster with
            modern technology and stunning UI/UX.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <Button
              href="#contact"
              className="!rounded-full !bg-gradient-to-r !from-[#7C3AED] !to-[#A855F7] w-full sm:w-auto !px-6 sm:!px-8 !py-3 sm:!py-4 !text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_45px_rgba(168,85,247,0.6)] hover:scale-105 transition-all duration-300"
            >
              Get Free Consultation →
            </Button>

            <Button
              href="https://nadanmarketers.com/"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="!rounded-full border border-white/10 bg-white/5 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 !text-white"
            >
              View Portfolio
            </Button>
          </div>

          {/* Stats */}

          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                120+
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Projects Delivered
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">60+</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Happy Clients
              </p>
            </div>

            <div className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">5★</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400">
                Client Rating
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Floating Action Buttons ================= */}

      <div className="fixed right-3 sm:right-4 lg:right-6 bottom-4 sm:bottom-8 z-40 flex flex-col gap-3 sm:gap-4">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/923090794620?text=Hi%2C%20I%27m%20interested%20in%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_12px_35px_rgba(124,58,237,.45)] transition-all duration-300 hover:scale-110"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 sm:h-6 sm:w-6"
            fill="currentColor"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12.004 2C6.486 2 2.004 6.482 2.004 12c0 1.85.503 3.66 1.457 5.238L2 22l4.897-1.437A9.958 9.958 0 0 0 12.004 22c5.518 0 10-4.482 10-10s-4.482-10-10-10zm0 18.16a8.14 8.14 0 0 1-4.15-1.135l-.297-.176-3.048.895.912-2.964-.194-.306A8.14 8.14 0 0 1 3.84 12c0-4.503 3.662-8.16 8.164-8.16 4.502 0 8.164 3.657 8.164 8.16 0 4.503-3.662 8.16-8.164 8.16z" />
          </svg>
        </a>

        {/* Share Button */}
        <button
          onClick={async () => {
            const shareData = {
              title: "NadanDevLab",
              text: "Check out NadanDevLab — web & mobile app development",
              url: window.location.href,
            };

            if (navigator.share) {
              try {
                await navigator.share(shareData);
              } catch (error) {
                console.error("Error sharing:", error);
              }
            } else {
              await navigator.clipboard.writeText(window.location.href);
              alert("Link copied to clipboard!");
            }
          }}
          aria-label="Share this page"
          className="group flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_12px_35px_rgba(124,58,237,.45)] transition-all duration-300 hover:scale-110"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
        </button>

        {/* Scroll To Top */}
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Scroll To Top"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-[0_12px_35px_rgba(124,58,237,.45)] transition-all duration-300 hover:scale-110"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 sm:h-6 sm:w-6 transition-transform duration-300 group-hover:-translate-y-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      </div>
    </section>
  );
}
