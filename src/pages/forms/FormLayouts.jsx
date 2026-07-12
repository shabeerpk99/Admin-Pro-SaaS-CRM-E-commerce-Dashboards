const FormLayouts = () => {
  return (
    <div className="space-y-6">
      <section className="soft-panel rounded-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Form Layouts</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Horizontal and stacked form templates for onboarding and profile workflows.</p>
      </section>

      <section className="soft-panel rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <input id="company-name" name="companyName" aria-label="Company name" placeholder="Company name" className="h-11 px-3 theme-rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <input id="company-website" name="companyWebsite" aria-label="Company website" placeholder="Company website" className="h-11 px-3 theme-rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <input id="contact-number" name="contactNumber" aria-label="Contact number" placeholder="Contact number" className="h-11 px-3 theme-rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <input id="tax-id" name="taxId" aria-label="Tax ID" placeholder="Tax ID" className="h-11 px-3 theme-rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </section>
    </div>
  );
};

export default FormLayouts;




