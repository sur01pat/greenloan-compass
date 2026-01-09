export interface ESGMonitoringSignal {
  loanId: string;
  expectedCO2ReductionTons: number;
  actualCO2ReductionTons: number;
  expectedEnergySavingsKwh: number;
  actualEnergySavingsKwh: number;
  lastUpdated: string;
}
