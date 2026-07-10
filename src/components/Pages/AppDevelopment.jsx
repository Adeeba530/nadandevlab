import Button from "../ui/Button";

export default function AppDevelopment() {
  return (
    <section className="relative overflow-hidden bg-[#090B16] pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-24 lg:pb-28">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-700/20 blur-[150px]" />

        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-14 lg:gap-20 px-4 sm:px-6 lg:flex-row lg:px-10">
        {/* LEFT */}

        <div className="flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-purple-300 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            Mobile App Development
          </span>

          <h1 className="mt-6 sm:mt-8 text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight text-white">
            Build
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              Next-Gen
            </span>
            <br />
            Mobile Apps
          </h1>

          <p className="mt-6 sm:mt-8 max-w-2xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-300">
            We craft beautiful Android & iOS applications that combine stunning
            design, powerful performance and scalable architecture to help your
            business grow.
          </p>

          {/* Buttons */}

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5">
            <Button
              href="#contact"
              className="!rounded-full !bg-gradient-to-r !from-[#7C3AED] !to-[#A855F7] !px-8 !py-4"
            >
              Start Project
            </Button>

            <Button
              href="#projects"
              variant="secondary"
              className="!rounded-full !px-8 !py-4"
            >
              View Portfolio
            </Button>
          </div>

          {/* Stats */}

          <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 lg:gap-10 text-center">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">50+</h3>
              <p className="mt-2 text-slate-400">Apps Delivered</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">4.9★</h3>
              <p className="mt-2 text-slate-400">Client Rating</p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">24/7</h3>
              <p className="mt-2 text-slate-400">Support</p>
            </div>
          </div>
        </div>
        {/* RIGHT */}
        <div className="flex-1 w-full flex flex-col lg:flex-row gap-6 lg:gap-8 items-center">
          {/* ================= DESKTOP DASHBOARD ================= */}
          <div className="w-full lg:w-1/2 space-y-4 sm:space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Nadan Dev Labs</h3>
                <p className="text-xs text-slate-400">Analytics Dashboard</p>
              </div>

              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">
                ND
              </div>
            </div>

            {/* Revenue */}
            <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-4 sm:p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-sm">Revenue</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                    $28,420
                  </h2>
                </div>

                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  +12%
                </span>
              </div>

              {/* Graph */}
              <div className="mt-8 flex items-end gap-2 h-36">
                <div className="h-10 w-full bg-purple-500/70 rounded"></div>
                <div className="h-16 w-full bg-purple-500 rounded"></div>
                <div className="h-12 w-full bg-purple-500/70 rounded"></div>
                <div className="h-24 w-full bg-fuchsia-500 rounded"></div>
                <div className="h-full w-full bg-purple-500 rounded"></div>
                <div className="h-20 w-full bg-blue-500 rounded"></div>
              </div>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">
                <h4 className="text-white font-semibold">Team</h4>
                <p className="text-slate-400 text-sm mt-2">12 Active Members</p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">
                <h4 className="text-white font-semibold">Progress</h4>
                <div className="h-2 bg-white/10 rounded-full mt-3">
                  <div className="h-2 w-[82%] bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Activity */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">
              <h4 className="text-white font-semibold">Activity</h4>

              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p>UI Design Completed</p>
                <p>App Published</p>
                <p>API Connected</p>
              </div>
            </div>
          </div>

          {/* ================= MOBILE MOCKUP ================= */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <div className="relative w-[220px] sm:w-[250px] lg:w-[280px] h-[450px] sm:h-[500px] lg:h-[560px] rounded-[36px] lg:rounded-[40px] bg-black border border-white/20 shadow-2xl overflow-hidden">
              {/* Screen glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 to-blue-500/10"></div>

              {/* Top notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full"></div>

              {/* Content */}
              <div className="relative p-4 sm:p-5 text-white">
                <p className="text-xs text-slate-400">Mobile App</p>
                <h3 className="text-lg font-bold mt-1">Dashboard</h3>

                {/* Stat */}
                <div className="mt-6 bg-white/5 border border-white/10 rounded-2xl p-4">
                  <p className="text-xs text-slate-400">Revenue</p>
                  <h2 className="text-xl sm:text-2xl font-bold mt-2">$28,420</h2>
                </div>

                {/* Mini graph */}
                <div className="mt-6 flex items-end gap-1 h-24">
                  <div className="w-full h-6 bg-purple-500 rounded"></div>
                  <div className="w-full h-12 bg-purple-500 rounded"></div>
                  <div className="w-full h-8 bg-fuchsia-500 rounded"></div>
                  <div className="w-full h-20 bg-purple-500 rounded"></div>
                  <div className="w-full h-10 bg-blue-500 rounded"></div>
                </div>

                {/* Status */}
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>UI Done</span>
                    <span>✔</span>
                  </div>

                  <div className="flex justify-between">
                    <span>API</span>
                    <span>✔</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Launch</span>
                    <span className="text-yellow-400">Soon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
