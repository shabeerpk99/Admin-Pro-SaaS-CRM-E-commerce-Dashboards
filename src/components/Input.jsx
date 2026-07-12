const Input = ({ label, type = "text", placeholder, helperText }) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-slate-600 dark:text-slate-300 font-semibold">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/45 focus:border-blue-300"
      />
      {helperText ? <p className="text-xs text-slate-500 dark:text-slate-400">{helperText}</p> : null}
    </div>
  );
};

export default Input;