import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Technology",
  description:
    "How the CarbinX appliance captures CO₂ from commercial boiler flue gas and recovers waste heat.",
};

export default function TechnologyPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Technology</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            Carbonate chemistry, applied to a boiler stack.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-ink/70 md:text-xl">
            CarbinX is a passive appliance that intercepts flue gas between a
            natural-gas boiler and the stack. CO₂ reacts with a potassium
            hydroxide solution to form potassium carbonate. The reaction is
            exothermic — we capture that heat too, and feed it back into
            building hot water.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-3">
            <Step
              n="01"
              title="Flue gas in"
              body="CO₂-rich exhaust from the boiler enters the unit at stack temperature. No combustion changes upstream, no boiler swap, no electrical upgrade."
            />
            <Step
              n="02"
              title="Carbonate reaction"
              body="CO₂ contacts an aqueous potassium hydroxide solution and reacts to form potassium carbonate — a commodity chemical that's removed and sold downstream."
            />
            <Step
              n="03"
              title="Heat recovery"
              body="Recovered thermal energy preheats domestic hot water before it returns to the boiler — up to 30% reduction in gas use on V3.5, targeting up to 70% on V4.0."
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/brand/photos/unit-in-situ.jpg"
              alt="CarbinX installed in a commercial boiler room"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div>
            <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">In the field</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">
              65+ units. Five countries. Nine years of field data.
            </h2>
            <p className="mt-6 text-ink/75 md:text-lg">
              CarbinX is in commercial mechanical rooms across the US, Canada,
              UK, Australia, and Japan — including the first hotel and first
              high school in the world with active carbon capture. Maintenance
              cycles mirror normal boiler service intervals.
            </p>
            <Link
              href="/specs"
              className="mt-8 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-brand"
            >
              Engineering specs →
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Output</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">
            Carbon doesn't go up the stack — it leaves as a product.
          </h2>
          <p className="mt-6 max-w-3xl text-ink/70 md:text-lg">
            Each unit produces 12–14 tonnes of potassium carbonate per year —
            a commodity chemical used in soaps, detergents, fertilizer,
            textiles, and industrial cleaners. Customers exchange spent
            solution on a regular service schedule; reprocessing happens
            downstream.
          </p>
        </div>
      </section>
    </>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div>
      <p className="font-display text-sm text-brand">{n}</p>
      <h3 className="mt-3 font-display text-xl text-ink md:text-2xl">{title}</h3>
      <p className="mt-3 text-ink/70">{body}</p>
    </div>
  );
}
