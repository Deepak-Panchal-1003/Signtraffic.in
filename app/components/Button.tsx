export default function Button({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}) {
  const classes = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "btn-outline-on-image border border-hairline",
  };

  return (
    <button className={classes[variant]}>
      {children}
    </button>
  );
}
