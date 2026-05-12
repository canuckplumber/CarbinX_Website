import { LiveDataWidget } from "@/components/live-data-widget";

export const metadata = {
  title: "Impact",
  description: "Measured emissions and energy impact from CarbinX units in the field.",
};

export default function ImpactPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 md:pt-28">
          <p className="font-display text-xs uppercase tracking-[0.25em] text-brand">Impact</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            Measured, not modelled.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink/70">
            Every CarbinX unit reports continuously. We publish the live feed
            from a single field unit so the impact is visible — not just
            estimated.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <LiveDataWidget />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <h2 className="max-w-3xl font-display text-3xl leading-tight text-ink md:text-4xl">
            Methodology
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg text-ink">CO₂ captured</h3>
              <p className="mt-2 text-ink/70">
                Calculated from sodium carbonate produced over the reporting
                period. We weigh and assay the output on every service
                interval; the live feed integrates flow rate and inlet CO₂
                concentration between services.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-ink">Energy saved</h3>
              <p className="mt-2 text-ink/70">
                Measured as the difference between boiler gas consumption with
                and without heat recovery active, normalized to outdoor
                temperature and DHW load.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-ink">Thermal efficiency</h3>
              <p className="mt-2 text-ink/70">
                Combined boiler + CarbinX system efficiency, computed against
                the boiler's nameplate rating with recovered flue-gas heat
                credited as useful output.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg text-ink">Live feed</h3>
              <p className="mt-2 text-ink/70">
                The live unit telemetry shown above reads from a single
                CarbinX unit in the field. Aggregated fleet data is available
                on request for evaluating multi-site deployments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
