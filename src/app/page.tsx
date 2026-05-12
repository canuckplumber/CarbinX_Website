import Image from "next/image";
import Link from "next/link";
import { LiveDataWidget } from "@/components/live-data-widget";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-mist/60 via-paper to-paper" />
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-32 md:pb-32">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">
            OEM · Carbon abatement & energy savings
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-7xl">
            The catalytic converter<br />
            <span className="text-brand">for buildings.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70 md:text-xl">
            CarbinX bolts onto an existing commercial boiler, intercepts the
            flue gas, captures the CO₂, and returns waste heat to the
            building's hot water system. Up to 30% off the gas bill.
            Independently verified emissions reduction. Installed in 1–2 weeks
            by a standard HVAC contractor.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/specs"
              className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
            >
              See the specs
            </Link>
            <Link
              href="/technology"
              className="inline-flex items-center rounded-full border border-line bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              How it works →
            </Link>
          </div>
        </div>
      </section>

      {/* Live data */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Field data</p>
              <h2 className="mt-3 font-display text-2xl text-ink md:text-3xl">
                One unit, real-time impact
              </h2>
            </div>
            <Link href="/impact" className="hidden text-sm font-medium text-ink/70 hover:text-brand md:inline">
              Methodology →
            </Link>
          </div>
          <div className="mt-8">
            <LiveDataWidget />
          </div>
        </div>
      </section>

      {/* What it does */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">The appliance</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">
              A boiler accessory that pays back twice.
            </h2>
            <p className="mt-6 text-ink/75 md:text-lg">
              CarbinX sits between an existing natural-gas boiler and its
              flue. Flue gas reacts with a potassium hydroxide solution; CO₂
              leaves as potassium carbonate — a saleable commodity chemical.
              The reaction is exothermic, and the recovered heat is fed back
              into the building's hot water system.
            </p>
            <ul className="mt-8 space-y-4">
              <Bullet title="Up to 30% off the gas bill">V3.5 cuts gas consumption up to 30%. V4.0 (in development) targets up to 70%.</Bullet>
              <Bullet title="Up to 73% emissions reduction">V4.0 verified by BrightSpot Climate's independent lifecycle analysis.</Bullet>
              <Bullet title="Sellable carbon, not waste">Each unit produces 12–14 tonnes of potassium carbonate per year — used in soaps, detergents, fertilizer, textiles, and industrial cleaners.</Bullet>
              <Bullet title="$50–80K, drop-in install">No boiler swap, no electrical upgrade, no downtime. 1–2 weeks with a standard HVAC contractor.</Bullet>
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-mist md:aspect-auto">
            <Image
              src="/brand/photos/unit-render.jpg"
              alt="CarbinX appliance render"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* Validation */}
      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Proof</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            65+ units. Five countries. Nine years of field data.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <Pillar
              title="Certified"
              body="NSF, CSA, and UL listed. Quarterly compliance audits by Intertek."
            />
            <Pillar
              title="Independently validated"
              body="Lifecycle analysis by BrightSpot Climate confirms emissions reduction across the deployed fleet."
            />
            <Pillar
              title="Globally patented"
              body="The capture and heat-recovery process is protected by patents across our deployed markets."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="rounded-3xl bg-ink p-10 text-paper md:p-16">
            <h2 className="max-w-3xl font-display text-3xl leading-tight md:text-5xl">
              Specifying a building, retrofitting a portfolio, or evaluating tech?
            </h2>
            <p className="mt-4 max-w-2xl text-paper/70 md:text-lg">
              Get engineering specs, install drawings, and a deployment
              estimate sized to your boiler load.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-brand-soft hover:text-ink"
              >
                Request a quote
              </Link>
              <Link
                href="/specs"
                className="inline-flex items-center rounded-full border border-paper/20 px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-paper/10"
              >
                Specifications
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Bullet({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" />
      <div>
        <p className="font-display text-base text-ink">{title}</p>
        <p className="mt-1 text-ink/70">{children}</p>
      </div>
    </li>
  );
}

function Pillar({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="mt-3 text-ink/70">{body}</p>
    </div>
  );
}
