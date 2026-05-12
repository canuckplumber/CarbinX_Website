export type UnitMetrics = {
  unitId: string;
  location: string;
  online: boolean;
  lastReportedAt: string;
  co2CapturedKgToday: number;
  co2CapturedKgLifetime: number;
  energySavedKwhToday: number;
  energySavedKwhLifetime: number;
  thermalEfficiencyPct: number;
};

const MOCK: UnitMetrics = {
  unitId: "CX-0001",
  location: "Calgary, AB",
  online: true,
  lastReportedAt: new Date().toISOString(),
  co2CapturedKgToday: 18.4,
  co2CapturedKgLifetime: 7421.6,
  energySavedKwhToday: 64.2,
  energySavedKwhLifetime: 23890.5,
  thermalEfficiencyPct: 96.3,
};

export async function getUnitMetrics(): Promise<UnitMetrics> {
  return MOCK;
}
