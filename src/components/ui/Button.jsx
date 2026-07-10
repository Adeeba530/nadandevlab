const styles = {
  primary:
    "bg-gold-gradient text-navy-950 font-semibold shadow-goldGlow hover:brightness-110",

  secondary:
    "border border-white/15 bg-white/5 text-white hover:bg-white/10",

  ghost:
    "text-white/80 hover:text-white",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}) {
  const base = `
    inline-flex items-center justify-center gap-2
    rounded-full
    px-6 py-3
    sm:px-7 sm:py-3.5
    lg:px-8 lg:py-4
    text-sm
    sm:text-base
    font-medium
    whitespace-nowrap
    transition-all duration-300
    hover:-translate-y-0.5
    active:scale-95
    focus:outline-none
    focus:ring-2
    focus:ring-purple-500/40
  `;

  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}