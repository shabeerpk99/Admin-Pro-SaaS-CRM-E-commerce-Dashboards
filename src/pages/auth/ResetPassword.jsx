import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "../../utils/validation";

const ResetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 600));
  };

  return (
    <div className="max-w-md mx-auto soft-panel theme-rounded p-6 sm:p-7 stagger stagger-1">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Authentication</p>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2">Reset Password</h1>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Choose a strong password with at least 10 characters.</p>

      <form className="space-y-3 mt-6" onSubmit={handleSubmit(onSubmit)} noValidate>
        <input
          type="password"
          placeholder="New Password"
          aria-label="New password"
          {...register("password")}
          className="w-full h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        />
        {errors.password ? <p className="text-xs text-red-600">{errors.password.message}</p> : null}
        <input
          type="password"
          placeholder="Confirm Password"
          aria-label="Confirm password"
          {...register("confirmPassword")}
          className="w-full h-11 px-3 border border-slate-200 dark:border-slate-700 theme-rounded bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        />
        {errors.confirmPassword ? <p className="text-xs text-red-600">{errors.confirmPassword.message}</p> : null}
        <button disabled={isSubmitting} className="w-full h-11 text-white font-semibold theme-rounded accent-gradient disabled:opacity-60">
          {isSubmitting ? "Updating..." : "Update Password"}
        </button>
      </form>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-5">
        Need to re-authenticate?{" "}
        <Link to="/auth/sign-in" className="accent-text font-semibold">
          Sign In
        </Link>
      </p>
    </div>
  );
};

export default ResetPassword;




