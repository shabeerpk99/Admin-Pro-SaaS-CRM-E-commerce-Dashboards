const Card = ({ title, value, delta, trend, tone = "brand" }) => {
  const toneMap = {
    brand: "from-blue-50 to-cyan-50 border-blue-100 dark:from-blue-950/40 dark:to-cyan-950/40 dark:border-blue-900/60",
    success: "from-emerald-50 to-green-50 border-emerald-100 dark:from-emerald-950/40 dark:to-green-950/40 dark:border-emerald-900/60",
    warning: "from-amber-50 to-orange-50 border-amber-100 dark:from-amber-950/40 dark:to-orange-950/40 dark:border-amber-900/60",
    rose: "from-rose-50 to-pink-50 border-rose-100 dark:from-rose-950/40 dark:to-pink-950/40 dark:border-rose-900/60",
  };

  const trendColor = trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400";

  return (
    <article className={`rounded-2xl border p-5 bg-linear-to-br ${toneMap[tone]} transition duration-300 hover:-translate-y-0.5 hover:shadow-md`}>
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm text-slate-600 dark:text-slate-300 font-semibold">{title}</h4>
        <span className={`text-xs font-semibold ${trendColor}`}>{delta}</span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">{value}</h2>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Compared with previous 30 days</p>
    </article>
  );
};

export default Card;