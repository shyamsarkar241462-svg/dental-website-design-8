import { siteConfig } from '@/config/site';

export function ComparisonMatrixSection() {
  return (
    <section id="compare" className="bg-canvas px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[38px]">
            Compare package tiers side-by-side
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border-crisp">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-crisp bg-stone">
                <th scope="col" className="p-4 font-display font-bold text-ink">
                  Feature
                </th>
                <th scope="col" className="p-4 font-display font-bold text-ink">
                  Essential
                </th>
                <th
                  scope="col"
                  className="bg-teal-tint p-4 font-display font-bold text-brand"
                >
                  Signature (Best Value)
                </th>
                <th scope="col" className="p-4 font-display font-bold text-ink">
                  VIP Suite
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-crisp bg-canvas">
              {siteConfig.comparisonTable.map((row) => (
                <tr key={row.feature}>
                  <th scope="row" className="p-4 font-semibold text-ink">
                    {row.feature}
                  </th>
                  <td className="p-4 text-muted">{row.essential}</td>
                  <td className="bg-teal-tint/60 p-4 font-semibold text-ink">
                    {row.signature}
                  </td>
                  <td className="p-4 text-muted">{row.vip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
