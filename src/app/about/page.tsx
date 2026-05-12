import Image from "next/image";
import Link from "next/link";
import { ShopLink } from "@/components/shop-link";

export const metadata = {
  title: "About",
  description:
    "An energy and carbon capture solution for the commercial heating industry. Founded in 2013, deployed across five countries.",
};

const LEADERSHIP = [
  { name: "Jaeson Cardiff", title: "Chief Executive Officer" },
  { name: "Kathi Fischer", title: "Chief Science Officer" },
  { name: "Brett Naiden", title: "Chief Operating Officer" },
  { name: "Paul Eveleigh", title: "Business Development" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-16 md:pt-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">
            About · Since 2013
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            An energy and carbon capture solution for the commercial heating industry.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-ink/70 md:text-xl">
            CarbinX is an OEM of carbon abatement and energy savings
            appliances built by CleanO2 Carbon Capture Technologies Inc.
            We've spent nine years building the certifications, utility
            relationships, and manufacturing partnerships that the commercial
            HVAC industry rewards over disruption.
          </p>
        </div>
      </section>

      {/* Proof points */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Proof points</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            Patented. Validated. Partnered.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            <Pillar
              title="Global patents"
              body="The CarbinX capture and heat-recovery process is patent-protected across our deployed markets in North America, Europe, and Asia-Pacific."
            />
            <Pillar
              title="Independently proven"
              body="65+ units in commercial mechanical rooms across the US, Canada, UK, Australia, and Japan. NSF, CSA, and UL listed; quarterly Intertek compliance audits; lifecycle analysis by BrightSpot Climate."
            />
            <Pillar
              title="Global partners"
              body="Manufacturing with SPX Corporation, Patterson-Kelley, and Weil-McLain. A $5M joint venture with New Jersey Resources. An exclusive Tokyo Gas commercialization agreement covering 200,000+ boilers."
            />
          </div>
        </div>
      </section>

      {/* Three businesses, one boundary */}
      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">How it all fits</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            One technology. Three businesses.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="font-display text-lg text-ink">The appliance</h3>
              <p className="mt-2 text-ink/70">
                CarbinX is the hardware — a drop-in appliance for commercial
                natural-gas boilers that captures CO₂ and recovers waste
                heat. Sold through standard mechanical-trade channels.
              </p>
              <Link href="/technology" className="mt-3 inline-block text-sm font-medium text-brand hover:underline">
                See how it works →
              </Link>
            </Card>
            <Card>
              <h3 className="font-display text-lg text-ink">The dashboard</h3>
              <p className="mt-2 text-ink/70">
                Customers, technicians, and admins monitor unit health and
                performance through a separate, secured platform. Every unit
                reports continuously.
              </p>
            </Card>
            <Card>
              <h3 className="font-display text-lg text-ink">The downstream</h3>
              <p className="mt-2 text-ink/70">
                Each unit produces 12–14 tonnes of potassium carbonate per
                year. Our sister brand CleanO2 turns it into personal care,
                fertilizer, ice melt, and detergents.
              </p>
              <ShopLink className="mt-3 inline-block text-sm font-medium text-brand hover:underline">
                Captured-carbon products →
              </ShopLink>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Leadership</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-ink md:text-5xl">
            The team.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((p) => (
              <PersonCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Photo + CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/brand/photos/unit-in-situ.jpg"
                alt="CarbinX in a commercial boiler room"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div>
              <h2 className="max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
                Talk to us.
              </h2>
              <p className="mt-4 max-w-xl text-ink/70 md:text-lg">
                Specifying a building, evaluating the tech, looking at the
                Series A, or just curious — pick the right door and we'll
                respond within two business days.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
                >
                  Engineering / sales
                </Link>
                <Link
                  href="/investors"
                  className="inline-flex items-center rounded-full border border-line bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  Investors
                </Link>
              </div>
            </div>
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

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl border border-line bg-paper p-8">{children}</div>;
}

function PersonCard({ name, title }: { name: string; title: string }) {
  return (
    <div className="rounded-3xl border border-line bg-paper p-6">
      <div className="aspect-square w-16 rounded-full bg-brand-mist" aria-hidden />
      <p className="mt-5 font-display text-lg text-ink">{name}</p>
      <p className="mt-1 text-sm text-brand">{title}</p>
    </div>
  );
}
