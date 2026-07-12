const invoiceItems = [
  { title: "Pro License", qty: 1, price: 79 },
  { title: "Advanced Support", qty: 1, price: 29 },
  { title: "Implementation Hours", qty: 8, price: 40 },
];

const Invoice = () => {
  const subtotal = invoiceItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  return (
    <div className="space-y-6">
      <section className="soft-panel theme-rounded p-6 stagger stagger-1">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Billing</p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">Invoice #INV-2026-0841</h1>
      </section>

      <section className="soft-panel theme-rounded p-6 stagger stagger-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-sm">
          <div>
            <p className="text-slate-500 dark:text-slate-400">From</p>
            <p className="font-semibold text-slate-800 dark:text-slate-100">Aether Admin LLC</p>
            <p className="text-slate-600 dark:text-slate-300">support@aetheradmin.com</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">To</p>
            <p className="font-semibold text-slate-800 dark:text-slate-100">BlueOcean Technologies</p>
            <p className="text-slate-600 dark:text-slate-300">finance@blueocean.io</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-155 text-sm">
            <thead className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="text-left py-3">Item</th>
                <th className="text-left">Qty</th>
                <th className="text-left">Price</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoiceItems.map((item) => (
                <tr key={item.title} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 text-slate-700 dark:text-slate-200 font-semibold">{item.title}</td>
                  <td className="text-slate-600 dark:text-slate-300">{item.qty}</td>
                  <td className="text-slate-600 dark:text-slate-300">${item.price}</td>
                  <td className="text-right text-slate-700 dark:text-slate-200">${item.qty * item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 ml-auto max-w-sm space-y-2 text-sm">
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-300"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-300"><span>Tax (12%)</span><span>${tax.toFixed(2)}</span></div>
          <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-slate-100 text-base border-t border-slate-200 dark:border-slate-700 pt-2"><span>Grand Total</span><span>${total.toFixed(2)}</span></div>
        </div>
      </section>
    </div>
  );
};

export default Invoice;




