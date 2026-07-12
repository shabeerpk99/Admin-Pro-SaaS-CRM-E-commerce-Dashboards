const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const days = Array.from({ length: 35 }, (_, index) => index + 1).map((value) => (value > 31 ? null : value));

const Calendar = () => {
  return (
    <div className="space-y-5">
      <section className="soft-panel theme-rounded p-5 sm:p-6 stagger stagger-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Team Calendar</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">A schedule template for launches, releases, and operational planning.</p>
      </section>

      <section className="soft-panel theme-rounded p-5 sm:p-6 stagger stagger-2">
        <div className="grid grid-cols-7 gap-2 mb-3">
          {weekDays.map((day) => (
            <div key={day} className="text-xs font-semibold text-slate-500 dark:text-slate-400 text-center py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => (
            <div
              key={`${day}-${index}`}
              className={`h-20 sm:h-24 theme-rounded border border-slate-200 dark:border-slate-700 p-2 ${
                day === 12 || day === 24 ? "bg-blue-50 dark:bg-blue-900/20" : "bg-white/80 dark:bg-slate-900"
              }`}
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">{day ?? ""}</p>
              {day === 12 ? <p className="mt-2 text-[10px] font-semibold accent-text">Release Planning</p> : null}
              {day === 24 ? <p className="mt-2 text-[10px] font-semibold accent-text">Client Demo</p> : null}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Calendar;




