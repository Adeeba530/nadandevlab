export default function Card({
  icon,
  title,
  children,
  className = "",
}) {
  return (
    <div
      className={`
        group relative overflow-hidden
        rounded-2xl lg:rounded-3xl
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-xl

        p-5
        sm:p-6
        lg:p-8

        transition-all duration-300
        hover:-translate-y-2
        hover:border-purple-500/40
        hover:bg-white/[0.06]
        hover:shadow-[0_20px_60px_rgba(124,58,237,.18)]

        ${className}
      `}
    >
      {/* Top Accent */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-purple-500/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Glow */}
      <div className="absolute -bottom-10 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icon */}
      {icon && (
        <div
          className="
            relative z-10
            mb-5
            flex
            h-12 w-12
            sm:h-14 sm:w-14
            lg:h-16 lg:w-16
            items-center justify-center
            rounded-2xl
            bg-gradient-to-br
            from-purple-600
            to-fuchsia-500
            text-white
            text-xl
            sm:text-2xl
            shadow-[0_10px_30px_rgba(124,58,237,.35)]
            transition-transform duration-300
            group-hover:scale-110
          "
        >
          {icon}
        </div>
      )}

      {/* Title */}
      {title && (
        <h3
          className="
            relative z-10
            mb-3
            text-xl
            sm:text-2xl
            font-bold
            text-white
          "
        >
          {title}
        </h3>
      )}

      {/* Content */}
      <div
        className="
          relative z-10
          text-sm
          sm:text-base
          leading-7
          text-slate-300
        "
      >
        {children}
      </div>
    </div>
  );
}