import Link from "next/link";

export const metadata = {
  title: "Specs",
  description:
    "Engineering specifications for CarbinX V3.5 (commercially available) and V4.0 (in development).",
};

const SPECS = [
  { label: "Gas bill reduction", v35: "Up to 30%", v40: "Up to 70% (target)" },
  { label: "Carbon emissions reduction", v35: "Field-verified", v40: "Up to 73%, verified by BrightSpot Climate" },
  { label: "Potassium carbonate output", v35: "12–14 t / unit / year", v40: "12–14 t / unit / year" },
  { label: "Unit price", v35: "$50K–$80K USD", v40: "TBD" },
  { label: "Installation", v35: "1–2 weeks, standard HVAC contractor", v40: "1–2 weeks, standard HVAC contractor" },
  { label: "Boiler compatibility", v35: "Natural-gas commercial boilers", v40: "Natural-gas commercial boilers" },
  { label: "Electrical upgrade required", v35: "No", v40: "No" },
  { label: "Certifications", v35: "NSF, CSA, UL listed", v40: "In progress" },
  { label: "Compliance audit", v35: "Quarterly, Intertek", v40: "Quarterly, Intertek" },
  { label: "Service interval", v35: "Standard with spent-solution exchange", v40: "Standard with spent-solution exchange" },
  { label: "Status", v35: "Commercially available, 65+ units deployed", v40: "In development" },
];

export default function SpecsPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 md:pt-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Specs</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            Engineering specifications.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Reference figures for design and procurement. For a deployment
            estimate sized to your boiler load, request a quote.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="overflow-hidden rounded-3xl border border-line">
            <table className="w-full text-left text-sm md:text-base">
              <thead className="bg-paper-soft">
                <tr>
                  <th className="px-6 py-5 font-display text-xs uppercase tracking-widest text-ink/60">Parameter</th>
                  <th className="px-6 py-5 font-display text-xs uppercase tracking-widest text-ink/60">V3.5 · Available today</th>
                  <th className="px-6 py-5 font-display text-xs uppercase tracking-widest text-ink/60">V4.0 · In development</th>
                </tr>
              </thead>
              <tbody>
                {SPECS.map((row, i) => (
                  <tr key={row.label} className={i % 2 ? "bg-paper-soft/40" : ""}>
                    <td className="px-6 py-4 font-display text-ink">{row.label}</td>
                    <td className="px-6 py-4 text-ink/80">{row.v35}</td>
                    <td className="px-6 py-4 text-ink/80">{row.v40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-ink/50">
            Figures are nominal and subject to site conditions. Final sizing
            confirmed during the engineering review. V4.0 specifications
            reflect current development targets and are subject to change
            through commercial release.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="rounded-3xl bg-ink p-10 text-paper md:p-16">
            <h2 className="max-w-2xl font-display text-3xl leading-tight md:text-4xl">
              Need detailed install drawings or a load-sized estimate?
            </h2>
            <p className="mt-4 max-w-2xl text-paper/70">
              Our engineering team will return a sized proposal within two
              business days.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-brand-soft hover:text-ink"
            >
              Request a quote →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
