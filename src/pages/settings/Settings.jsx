import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema } from "../../utils/validation";
import Button from "../../components/Button";

const Settings = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      timezone: "",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 700));
  };

  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-5 sm:p-6 stagger stagger-1 bg-[linear-gradient(130deg,#f8fafc_0%,#eef2ff_100%)] dark:bg-[linear-gradient(130deg,#0f172a_0%,#0f1f3f_100%)]">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Account Settings</h2>
        <p className="text-slate-600 dark:text-slate-300 mt-2">Configure your organization profile, security, and communication preferences.</p>
      </section>

      <section className="soft-panel rounded-2xl p-6 max-w-3xl stagger stagger-2">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">Full Name</span>
              <input
                aria-label="Full name"
                autoComplete="off"
                {...register("fullName")}
                className="h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              />
              {errors.fullName ? <p className="text-xs text-red-600">{errors.fullName.message}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">This name appears on invoices and team workspace.</p>}
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">Business Email</span>
              <input
                type="email"
                aria-label="Business email"
                autoComplete="off"
                {...register("email")}
                className="h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              />
              {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">Use your primary administrator address.</p>}
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">Password</span>
              <input
                type="password"
                placeholder="Minimum 10 characters"
                aria-label="Password"
                autoComplete="new-password"
                {...register("password")}
                className="h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              />
              {errors.password ? <p className="text-xs text-red-600">{errors.password.message}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">Minimum 10 characters required.</p>}
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-sm text-slate-600 dark:text-slate-300 font-semibold">Timezone</span>
              <input
                aria-label="Timezone"
                autoComplete="off"
                {...register("timezone")}
                className="h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
              />
              {errors.timezone ? <p className="text-xs text-red-600">{errors.timezone.message}</p> : <p className="text-xs text-slate-500 dark:text-slate-400">Used for reports and schedule automations.</p>}
            </label>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 space-y-3">
          <p className="font-semibold text-slate-800 dark:text-slate-100">Notification Preferences</p>
          <label className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            Weekly growth report
            <input id="weekly-report" name="weeklyReport" type="checkbox" defaultChecked className="w-4 h-4" />
          </label>
          <label className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            Security alerts
            <input id="security-alerts" name="securityAlerts" type="checkbox" defaultChecked className="w-4 h-4" />
          </label>
          <label className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            Marketing updates
            <input id="marketing-updates" name="marketingUpdates" type="checkbox" className="w-4 h-4" />
          </label>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save Changes"}</Button>
            <Button type="button" variant="subtle">Cancel</Button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Settings;



