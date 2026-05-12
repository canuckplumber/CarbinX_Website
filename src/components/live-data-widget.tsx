import { getUnitMetrics } from "@/lib/unit-metrics";

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export async function LiveDataWidget() {
  const m = await getUnitMetrics();
  return (
    <div className="rounded-2xl border border-line bg-paper-soft p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              m.online ? "bg-emerald-500" : "bg-zinc-400"
            }`}
            aria-hidden
          />
          <p className="font-display text-sm uppercase tracking-widest text-ink/70">
            Live unit · {m.unitId} · {m.location}
          </p>
        </div>
        <p className="text-xs text-ink/50">
          Placeholder — live feed comes online with first field unit
        </p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
        <Stat label="CO₂ captured today" value={`${fmt.format(m.co2CapturedKgToday)} kg`} />
        <Stat label="CO₂ captured lifetime" value={`${fmt.format(m.co2CapturedKgLifetime)} kg`} />
        <Stat label="Energy saved today" value={`${fmt.format(m.energySavedKwhToday)} kWh`} />
        <Stat label="Thermal efficiency" value={`${fmt.format(m.thermalEfficiencyPct)} %`} />
      </dl>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-ink/55">{label}</dt>
      <dd className="mt-1 font-display text-2xl text-ink md:text-3xl">{value}</dd>
    </div>
  );
}
