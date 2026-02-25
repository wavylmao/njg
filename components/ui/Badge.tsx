interface BadgeProps {
  label: string;
  variant?: "default" | "dark";
}

export default function Badge({ label, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-medium rounded-sm border ${
        variant === "dark"
          ? "bg-white/10 text-text-inverse border-white/20"
          : "bg-bg-secondary text-text-primary border-border"
      }`}
    >
      {label}
    </span>
  );
}
