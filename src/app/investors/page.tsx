import Link from "next/link";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Investors",
  description:
    "CarbinX is raising a $8M Series A to scale the commercial-building carbon-capture appliance. Request the deck.",
};

const LEADERSHIP = [
  {
    name: "Jaeson Cardiff",
    title: "Chief Executive Officer",
    body: "Leads CleanO2 and CarbinX. Building the OEM playbook for carbon-capture appliances since 2013.",
  },
  {
    name: "Kathi Fischer",
    title: "Chief Science Officer",
    body: "Owns the chemistry, certifications, and lifecycle validation behind CarbinX.",
  },
  {
    name: "Brett Naiden",
    title: "Chief Operating Officer",
    body: "Runs manufacturing scale-up, supply chain, and deployment with our OEM partners.",
  },
  {
    name: "Paul Eveleigh",
    title: "Business Development",
    body: "Heads international commercialization, including the UK market and global utility partnerships.",
  },
];

export default function InvestorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">
            Investors · Series A
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            The catalytic converter for buildings. <span className="text-brand">We're raising.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-ink/70 md:text-xl">
            CarbinX is a commercial-scale carbon-capture and heat-recovery
            appliance for natural-gas boilers. 65+ units deployed across five
            countries, NSF/CSA/UL listed, partnered with SPX Corporation,
            New Jersey Resources, and Tokyo Gas. We're raising $8M to scale
            manufacturing and field deployment.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="#deck"
              className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
            >
              Request the deck →
            </Link>
          </div>
        </div>
      </section>

      {/* The opportunity */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">The opportunity</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            A carbon-abatement appliance, sold like an HVAC component.
          </h2>
          <p className="mt-6 max-w-3xl text-ink/70 md:text-lg">
            Commercial buildings vent heat they already paid for, and pay
            again for the carbon. Electrification doesn't pencil for existing
            cold-climate buildings; industrial-scale capture doesn't scale to
            a hospital or apartment building. CarbinX is the missing
            middle — installable by a standard HVAC contractor for $50–80K.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <Pillar
              title="Hardware OEM, not a service"
              body="CarbinX ships as a discrete unit through standard mechanical-trade channels. Hardware revenue per install, plus recurring revenue from spent-solution exchange and the unit data layer."
            />
            <Pillar
              title="Multiple revenue streams per unit"
              body="Hardware ($50–80K), DaaS subscription ($650/mo), green-chemical sales ($6–8/kg, 7,000 kg/yr), and carbon credits as markets mature."
            />
            <Pillar
              title="Slowest-industry moat"
              body="Commercial HVAC runs on century-old relationships. Certifications, utility partnerships, and trades-channel trust are non-shortcuttable. We have nine years of head start."
            />
          </div>
        </div>
      </section>

      {/* Traction */}
      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Traction</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">
            Built. Operating. Reporting.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            <Stat n="65+" label="Units deployed in the field" />
            <Stat n="5" label="Countries (US, CA, UK, AU, JP)" />
            <Stat n="9 yrs" label="Of field data" />
            <Stat n="73%" label="Verified CO₂ reduction (V4.0)" />
          </div>
          <p className="mt-10 max-w-3xl text-ink/70">
            Deployed across hotels, hospitals, schools, municipal buildings,
            and corporate headquarters — including the first hotel and first
            high school in the world with active carbon capture. NSF, CSA,
            and UL listed with quarterly Intertek compliance audits.
            Independent lifecycle analysis by BrightSpot Climate.
          </p>
        </div>
      </section>

      {/* Partners */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Partnerships</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            Manufacturing, distribution, and international commercialization in place.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <Pillar
              title="SPX Corporation"
              body="Strategic manufacturing partnership with SPX, Patterson-Kelley, and Weil-McLain. Production at scale through established boiler OEMs."
            />
            <Pillar
              title="New Jersey Resources"
              body="$5M joint venture to finance and deploy CarbinX to 575,000 rate-base customers. Forecasting 10,000 units over 3–5 years. New Mexico Gas is exploring a similar structure."
            />
            <Pillar
              title="Tokyo Gas"
              body="Exclusive Japan commercialization agreement covering 200,000+ boilers — deployed independently. Clearest signal of product-market fit outside North America."
            />
          </div>
        </div>
      </section>

      {/* Use of funds */}
      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Use of funds</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            $8M Series A to execute on committed demand.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            <FundCard amount="$3M" title="Talent" body="Recruit top-tier C-suite to build out US operations and accelerate growth." />
            <FundCard amount="$1M" title="Facility expansion" body="Lease a larger production facility and improve operational capabilities." />
            <FundCard amount="$2M" title="Operational scale-up" body="Accelerate V3.5 manufacturing and deployment; increase market penetration." />
            <FundCard amount="$2M" title="Product development" body="Bring V4.0 to commercial readiness through manufacturing partnerships." />
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Leadership</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">
            Built by operators.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Request the deck */}
      <section id="deck" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">
            Request access
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-5xl">
            Request the deck.
          </h2>
          <p className="mt-6 text-lg text-ink/70">
            We share the deck and detailed financials on request after a brief
            qualifying email. Tell us about your fund and check size and
            we'll be in touch within two business days.
          </p>

          <ContactForm
            kind="investor"
            messageLabel="Fund / thesis / check size"
            submitLabel="Request access →"
            successTitle="Thanks — we'll be in touch."
            successBody="An investor relations contact will reach out within two business days."
          />

          <div className="mt-16 border-t border-line pt-8 text-sm text-ink/60">
            <p>
              Or email{" "}
              <a href="mailto:investors@carbinx.com" className="text-brand hover:underline">
                investors@carbinx.com
              </a>{" "}
              directly.
            </p>
            <p className="mt-2">
              Looking for product information instead?{" "}
              <Link href="/contact" className="text-brand hover:underline">
                Contact engineering →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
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

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl text-ink md:text-5xl">{n}</p>
      <p className="mt-2 text-sm text-ink/60">{label}</p>
    </div>
  );
}

function FundCard({ amount, title, body }: { amount: string; title: string; body: string }) {
  return (
    <div className="rounded-3xl border border-line bg-paper p-6">
      <p className="font-display text-3xl text-brand">{amount}</p>
      <p className="mt-3 font-display text-lg text-ink">{title}</p>
      <p className="mt-2 text-sm text-ink/70">{body}</p>
    </div>
  );
}

function PersonCard({ name, title, body }: { name: string; title: string; body: string }) {
  return (
    <div className="rounded-3xl border border-line bg-paper p-6">
      <div className="aspect-square w-16 rounded-full bg-brand-mist" aria-hidden />
      <p className="mt-5 font-display text-lg text-ink">{name}</p>
      <p className="mt-1 text-sm text-brand">{title}</p>
      <p className="mt-3 text-sm text-ink/70">{body}</p>
    </div>
  );
}
