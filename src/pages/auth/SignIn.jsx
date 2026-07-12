import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "../../utils/validation";

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 600));
  };

  return (
    <div className="max-w-md mx-auto soft-panel theme-rounded p-6 sm:p-7 stagger stagger-1">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Authentication</p>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2">Welcome Back</h1>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Use this as a production-ready auth page template.</p>

      <form className="space-y-3 mt-6" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="block">
          <span className="sr-only">Email address</span>
        <input
          type="email"
          placeholder="Email"
          aria-label="Email address"
          {...register("email")}
          className="w-full h-11 px-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        />
        </label>
        {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}

        <label className="block">
          <span className="sr-only">Password</span>
        <input
          type="password"
          placeholder="Password"
          aria-label="Password"
          {...register("password")}
          className="w-full h-11 px-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
        />
        </label>
        {errors.password ? <p className="text-xs text-red-600">{errors.password.message}</p> : null}

        <button disabled={isSubmitting} className="w-full h-11 text-white font-semibold theme-rounded accent-gradient disabled:opacity-60">
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="mt-5 flex items-center justify-between text-sm">
        <Link to="/auth/forgot-password" className="accent-text font-semibold">
          Forgot password?
        </Link>
        <Link to="/auth/reset-password" className="text-slate-500 dark:text-slate-400">
          Reset template
        </Link>
      </div>
    </div>
  );
};

export default SignIn;




