import { ESGMonitoringSignal } from "../models/ESGMonitoring";

export type ESGDriftStatus = "ON_TRACK" | "DRIFTING" | "CRITICAL";

export const calculateESGDrift = (
  signal: ESGMonitoringSignal
): ESGDriftStatus => {
  const co2Ratio =
    signal.actualCO2ReductionTons / signal.expectedCO2ReductionTons;

  if (co2Ratio < 0.7) return "CRITICAL";
  if (co2Ratio < 0.9) return "DRIFTING";

  return "ON_TRACK";
};
