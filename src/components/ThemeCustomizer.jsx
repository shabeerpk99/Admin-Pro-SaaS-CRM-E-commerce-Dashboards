const accentOptions = [
  { key: "ocean", label: "Ocean", colorA: "#1f4dff", colorB: "#0ea5e9" },
  { key: "emerald", label: "Emerald", colorA: "#059669", colorB: "#0d9488" },
  { key: "sunset", label: "Sunset", colorA: "#ea580c", colorB: "#db2777" },
];

const radiusOptions = [
  { key: "cozy", label: "Cozy" },
  { key: "compact", label: "Compact" },
  { key: "sharp", label: "Sharp" },
];

const ThemeCustomizer = ({
  isOpen,
  onClose,
  theme,
  accent,
  radius,
  onThemeChange,
  onAccentChange,
  onRadiusChange,
}) => {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-slate-950/30 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-60 h-screen w-full sm:w-95 lg:w-105 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700 p-5 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Customizer</p>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Theme Studio</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
          >
            <svg className="w-4 h-4 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <section className="soft-panel theme-rounded p-4 mb-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
            <span className="w-4 h-4 rounded-full border-2 border-slate-500" />
            Color Mode
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onThemeChange("light")}
              className={`h-10 rounded-lg border text-sm font-semibold ${
                theme === "light"
                  ? "border-blue-400 bg-blue-50 text-blue-700"
                  : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4" />
                </svg>
                Light
              </span>
            </button>
            <button
              onClick={() => onThemeChange("dark")}
              className={`h-10 rounded-lg border text-sm font-semibold ${
                theme === "dark"
                  ? "border-blue-400 bg-blue-50 text-blue-700"
                  : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
                </svg>
                Dark
              </span>
            </button>
          </div>
        </section>

        <section className="soft-panel theme-rounded p-4 mb-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
            <span className="w-4 h-4 rounded-md bg-linear-to-br from-blue-500 to-cyan-400" />
            Accent Palette
          </p>
          <div className="space-y-3">
            {accentOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => onAccentChange(option.key)}
                className={`w-full flex items-center justify-between p-3 rounded-lg border ${
                  accent === option.key
                    ? "border-blue-400 bg-blue-50 dark:bg-slate-800"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{option.label}</span>
                <span
                  className="w-14 h-6 rounded-full"
                  style={{
                    background: `linear-gradient(120deg, ${option.colorA}, ${option.colorB})`,
                  }}
                />
              </button>
            ))}
          </div>
        </section>

        <section className="soft-panel theme-rounded p-4">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Border Radius</p>
          <div className="space-y-2">
            {radiusOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => onRadiusChange(option.key)}
                className={`w-full h-10 rounded-lg border text-sm font-semibold ${
                  radius === option.key
                    ? "border-blue-400 bg-blue-50 text-blue-700"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      </aside>
    </>
  );
};

export default ThemeCustomizer;
