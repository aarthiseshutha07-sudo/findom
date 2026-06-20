export interface Institution {
  id: string; // e.g. 'vsg-01'
  name: string;
  ticker: string; // e.g. 'VSG.NYSE'
  country: string;
  bucket: number;
  healthScore: number; // 0 to 100
  leverageRatio: number; // e.g., multiplier (like 12.4x) or percentage (5.42%)
  exposure: number; // In trillions ($ USD)
  volatilityHistory: number[]; // Array of values for sparklines
  contagionPotential: number; // 0 to 10 scale (e.g. 8.9)
  interbankLending: number; // In billions ($ USD)
  derivativeGross: number; // In trillions ($ USD)
  type: 'Bank' | 'Insurance' | 'AssetManager' | 'ClearingHouse';
  jurisdiction: 'USA' | 'EUR' | 'UK' | 'FRA' | 'GER' | 'APAC';
  status: 'stable' | 'warning' | 'critical';
}

export interface RiskEvent {
  timestamp: string;
  entityId: string;
  eventType: string; // e.g. 'LIQUIDITY DRAIN'
  severity: 'NORMAL' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  institution: string;
  magnitude: string; // e.g. '-$420M'
  statusString: 'ACTIVE' | 'LOGGED' | 'CRITICAL';
}

export interface SimulationConfig {
  patientZeroId: string;
  interestRateHike: number; // in bps
  liquidityCrunch: number; // %
  equityDrawdown: number; // %
  includeSecondaryContagion: boolean;
  automatedRegulatoryResponse: boolean;
  contagionSpeed: number; // e.g., multiplier (2.5)
  leverageRatioLimit: number; // leverage ratio (e.g. 15)
}

export interface SimulationNode {
  id: string; // Matches institution ID
  name: string;
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  status: 'stable' | 'warning' | 'critical';
  health: number; // current health percentage
}

export interface SimulationLink {
  source: string;
  target: string;
  flowVolume: number; // relative size of exposure
}
