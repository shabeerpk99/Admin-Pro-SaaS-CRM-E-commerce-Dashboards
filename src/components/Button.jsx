const Button = ({ children, variant = "primary", type = "button", ...props }) => {
  const variants = {
    primary: "accent-gradient text-white",
    subtle: "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800",
  };

  return (
    <button
      type={type}
      className={`px-5 py-2.5 theme-rounded transition duration-200 shadow-sm text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;