import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-[0_0_24px_-4px_rgba(52,211,153,0.4)]",
  secondary:
    "bg-white/[0.04] text-zinc-100 border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.14]",
  ghost: "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  icon: Icon,
  external = false,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]";

  const classes = `${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {Icon && <Icon className="h-4 w-4" strokeWidth={1.75} />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={classes}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}
