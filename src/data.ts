import { Institution, RiskEvent, SimulationLink, SimulationNode } from './types';

export const INITIAL_INSTITUTIONS: Institution[] = [
  {
    id: 'vsg-01',
    name: 'Vanguard Sentinel Group',
    ticker: 'VSG.NYSE',
    country: 'USA',
    bucket: 4,
    healthScore: 84.2,
    leverageRatio: 12.4, // multiplier
    exposure: 2.8, // In Trillions
    volatilityHistory: [15, 14, 16, 12, 13, 20, 15, 25, 23, 28, 26, 21, 24],
    contagionPotential: 9.2,
    interbankLending: 412.8,
    derivativeGross: 12.4,
    type: 'Bank',
    jurisdiction: 'USA',
    status: 'critical'
  },
  {
    id: 'jpm-02',
    name: 'JPMorgan Chase & Co.',
    ticker: 'JPM.NYSE',
    country: 'USA',
    bucket: 4,
    healthScore: 88.4,
    leverageRatio: 5.42,
    exposure: 3.74,
    volatilityHistory: [8, 10, 9, 12, 11, 14, 15, 13, 12, 10, 12, 11, 9],
    contagionPotential: 7.8,
    interbankLending: 320.0,
    derivativeGross: 14.5,
    type: 'Bank',
    jurisdiction: 'USA',
    status: 'stable'
  },
  {
    id: 'db-03',
    name: 'Deutsche Bank AG',
    ticker: 'DB.FRA',
    country: 'Germany',
    bucket: 2,
    healthScore: 42.1,
    leverageRatio: 3.88,
    exposure: 1.45,
    volatilityHistory: [15, 18, 22, 20, 19, 25, 28, 30, 26, 24, 29, 32, 35],
    contagionPotential: 6.5,
    interbankLending: 150.0,
    derivativeGross: 6.2,
    type: 'Bank',
    jurisdiction: 'GER',
    status: 'warning'
  },
  {
    id: 'ca-04',
    name: 'Credit Agricole Group',
    ticker: 'ACA.PAR',
    country: 'France',
    bucket: 1,
    healthScore: 24.9,
    leverageRatio: 3.12,
    exposure: 2.11,
    volatilityHistory: [30, 32, 28, 35, 38, 42, 45, 40, 38, 43, 41, 46, 49],
    contagionPotential: 8.9,
    interbankLending: 180.5,
    derivativeGross: 8.8,
    type: 'Bank',
    jurisdiction: 'FRA',
    status: 'critical'
  },
  {
    id: 'hsbc-05',
    name: 'HSBC Holdings PLC',
    ticker: 'HSBA.LSE',
    country: 'United Kingdom',
    bucket: 3,
    healthScore: 76.2,
    leverageRatio: 4.95,
    exposure: 2.96,
    volatilityHistory: [12, 14, 13, 15, 16, 12, 13, 15, 17, 16, 18, 15, 14],
    contagionPotential: 7.2,
    interbankLending: 210.0,
    derivativeGross: 9.3,
    type: 'Bank',
    jurisdiction: 'UK',
    status: 'stable'
  },
  {
    id: 'apex-06',
    name: 'Apex Liquidity Corp',
    ticker: 'APEX.LN',
    country: 'United Kingdom',
    bucket: 2,
    healthScore: 81.0,
    leverageRatio: 6.8,
    exposure: 1.1,
    volatilityHistory: [10, 12, 11, 14, 15, 18, 20, 16, 15, 17, 19, 21, 23],
    contagionPotential: 5.4,
    interbankLending: 95.0,
    derivativeGross: 3.1,
    type: 'ClearingHouse',
    jurisdiction: 'UK',
    status: 'stable'
  },
  {
    id: 'prime-07',
    name: 'Prime Sovereign Fund',
    ticker: 'PSF.SG',
    country: 'Singapore',
    bucket: 3,
    healthScore: 79.0,
    leverageRatio: 1.2,
    exposure: 1.9,
    volatilityHistory: [5, 4, 6, 5, 5, 4, 3, 5, 4, 6, 5, 4, 5],
    contagionPotential: 4.8,
    interbankLending: 40.0,
    derivativeGross: 0.5,
    type: 'AssetManager',
    jurisdiction: 'APAC',
    status: 'stable'
  },
  {
    id: 'gzt-08',
    name: 'Global Zenith Trust',
    ticker: 'GZT.NYSE',
    country: 'USA',
    bucket: 5,
    healthScore: 94.0,
    leverageRatio: 8.52,
    exposure: 4.2,
    volatilityHistory: [6, 7, 8, 5, 7, 6, 8, 9, 6, 7, 8, 7, 6],
    contagionPotential: 9.4,
    interbankLending: 450.0,
    derivativeGross: 18.2,
    type: 'Bank',
    jurisdiction: 'USA',
    status: 'stable'
  },
  {
    id: 'atlas-09',
    name: 'Atlas Global Equity',
    ticker: 'AGE.EUR',
    country: 'Ireland',
    bucket: 1,
    healthScore: 48.0,
    leverageRatio: 14.1,
    exposure: 0.85,
    volatilityHistory: [25, 26, 27, 29, 31, 35, 40, 38, 36, 39, 42, 45, 48],
    contagionPotential: 6.2,
    interbankLending: 78.0,
    derivativeGross: 4.4,
    type: 'AssetManager',
    jurisdiction: 'EUR',
    status: 'warning'
  },
  {
    id: 'nexus-10',
    name: 'Nexus Clearing House',
    ticker: 'NEX.HK',
    country: 'Hong Kong',
    bucket: 3,
    healthScore: 71.5,
    leverageRatio: 3.1, // multiplier representation
    exposure: 1.6,
    volatilityHistory: [14, 15, 12, 16, 15, 18, 17, 19, 21, 23, 20, 18, 19],
    contagionPotential: 8.1,
    interbankLending: 135.0,
    derivativeGross: 7.9,
    type: 'ClearingHouse',
    jurisdiction: 'APAC',
    status: 'warning'
  },
  {
    id: 'horizon-11',
    name: 'Vanguard Horizon',
    ticker: 'VH.NYSE',
    country: 'USA',
    bucket: 3,
    healthScore: 38.2,
    leverageRatio: 15.2,
    exposure: 2.4,
    volatilityHistory: [20, 22, 21, 24, 25, 28, 31, 35, 38, 42, 40, 43, 46],
    contagionPotential: 8.5,
    interbankLending: 240.0,
    derivativeGross: 11.2,
    type: 'Insurance',
    jurisdiction: 'USA',
    status: 'critical'
  },
  {
    id: 'summit-12',
    name: 'Summit Mutual Trust',
    ticker: 'SUM.NYSE',
    country: 'USA',
    bucket: 2,
    healthScore: 89.0,
    leverageRatio: 1.0,
    exposure: 1.2,
    volatilityHistory: [8, 9, 8, 7, 8, 7, 6, 8, 9, 8, 7, 6, 7],
    contagionPotential: 3.5,
    interbankLending: 25.0,
    derivativeGross: 0.1,
    type: 'AssetManager',
    jurisdiction: 'USA',
    status: 'stable'
  },
  {
    id: 'euroclear-13',
    name: 'Euro-Clearing House',
    ticker: 'ECH.BRU',
    country: 'Belgium',
    bucket: 4,
    healthScore: 68.1,
    leverageRatio: 2.1,
    exposure: 4.25,
    volatilityHistory: [10, 11, 10, 12, 11, 13, 12, 14, 15, 13, 14, 16, 15],
    contagionPotential: 8.7,
    interbankLending: 380.0,
    derivativeGross: 15.4,
    type: 'ClearingHouse',
    jurisdiction: 'EUR',
    status: 'stable'
  }
];

export const INITIAL_EVENTS: RiskEvent[] = [
  {
    timestamp: '23:11:28.54',
    eventType: 'Counterparty Breach',
    entityId: 'JP-4091-MOR',
    severity: 'CRITICAL',
    institution: 'JPMorgan Chase & Co.',
    magnitude: '-$420M',
    statusString: 'CRITICAL'
  },
  {
    timestamp: '23:11:26.24',
    eventType: 'Margin Call Failure',
    entityId: 'EU-8822-BNP',
    severity: 'HIGH',
    institution: 'Deutsche Bank AG',
    magnitude: '-$88M',
    statusString: 'ACTIVE'
  },
  {
    timestamp: '23:11:23.94',
    eventType: 'Liquidity Withdrawal',
    entityId: 'CN-1102-ICB',
    severity: 'HIGH',
    institution: 'Credit Agricole Group',
    magnitude: '-$1.2B',
    statusString: 'ACTIVE'
  },
  {
    timestamp: '23:11:21.64',
    eventType: 'Repo Facility Adjust',
    entityId: 'US-5500-FED',
    severity: 'NORMAL',
    institution: 'Vanguard Sentinel Group',
    magnitude: '+$15B',
    statusString: 'LOGGED'
  },
  {
    timestamp: '23:11:19.34',
    eventType: 'Tier 1 Threshold Breach',
    entityId: 'CH-2210-CSG',
    severity: 'HIGH',
    institution: 'HSBC Holdings PLC',
    magnitude: '-2.2%',
    statusString: 'ACTIVE'
  }
];

// Presets for the Stress Test simulator
export const HISTORICAL_PRESETS = [
  {
    id: 'subprime',
    name: '2008 Housing Crisis',
    description: 'Repo Market Freeze + Lehman Collapse',
    config: {
      patientZeroId: 'vsg-01',
      interestRateHike: 350,
      liquidityCrunch: 25,
      equityDrawdown: 55,
      includeSecondaryContagion: true,
      automatedRegulatoryResponse: false,
      contagionSpeed: 3.0,
      leverageRatioLimit: 25
    }
  },
  {
    id: 'ltcm',
    name: '1998 LTCM Default',
    description: 'Arbitrage Convergence Failure',
    config: {
      patientZeroId: 'db-03',
      interestRateHike: 150,
      liquidityCrunch: 12,
      equityDrawdown: 30,
      includeSecondaryContagion: true,
      automatedRegulatoryResponse: true,
      contagionSpeed: 1.5,
      leverageRatioLimit: 15
    }
  },
  {
    id: 'custom-alpha',
    name: 'Custom Protocol: ALPHA-01',
    description: 'Active Simulation Thresholds',
    config: {
      patientZeroId: 'ca-04',
      interestRateHike: 250,
      liquidityCrunch: 15,
      equityDrawdown: 42,
      includeSecondaryContagion: true,
      automatedRegulatoryResponse: false,
      contagionSpeed: 2.5,
      leverageRatioLimit: 15
    }
  }
];

// Graph Nodes layout positioning for SVG frame of 700 width, 450 height
export const GRAPH_NODES_INIT: SimulationNode[] = [
  { id: 'gzt-08', name: 'Global Clearing', x: 350, y: 220, radius: 36, vx: 0.1, vy: -0.05, status: 'stable', health: 100 },
  { id: 'db-03', name: 'Emerging Markets', x: 230, y: 150, radius: 25, vx: -0.12, vy: 0.08, status: 'warning', health: 64 },
  { id: 'hsbc-05', name: 'G7 Commercial', x: 470, y: 150, radius: 28, vx: 0.05, vy: -0.1, status: 'stable', health: 92 },
  { id: 'ca-04', name: 'Derivative Hub X', x: 120, y: 200, radius: 20, vx: -0.03, vy: -0.05, status: 'critical', health: 4 },
  { id: 'vsg-01', name: 'Lehman Sys', x: 350, y: 340, radius: 32, vx: 0.08, vy: 0.05, status: 'critical', health: 24 },
  { id: 'jpm-02', name: 'Node 01', x: 150, y: 80, radius: 18, vx: 0.04, vy: -0.03, status: 'stable', health: 85 },
  { id: 'apex-06', name: 'Node 02', x: 450, y: 70, radius: 18, vx: -0.06, vy: 0.04, status: 'warning', health: 60 },
  { id: 'prime-07', name: 'Node 03', x: 190, y: 330, radius: 16, vx: 0.05, vy: -0.08, status: 'stable', health: 95 },
  { id: 'summit-12', name: 'Node 04', x: 520, y: 280, radius: 16, vx: -0.05, vy: 0.06, status: 'critical', health: 12 },
  { id: 'atlas-09', name: 'Liquidity Pool', x: 580, y: 160, radius: 14, vx: 0.03, vy: -0.04, status: 'stable', health: 98 },
  { id: 'horizon-11', name: 'Euro Link', x: 280, y: 70, radius: 14, vx: -0.02, vy: 0.05, status: 'stable', health: 81 }
];

export const GRAPH_LINKS: SimulationLink[] = [
  { source: 'gzt-08', target: 'db-03', flowVolume: 1.5 },
  { source: 'gzt-08', target: 'hsbc-05', flowVolume: 2.0 },
  { source: 'gzt-08', target: 'vsg-01', flowVolume: 2.5 },
  { source: 'db-03', target: 'ca-04', flowVolume: 1.8 },
  { source: 'db-03', target: 'horizon-11', flowVolume: 1.0 },
  { source: 'hsbc-05', target: 'apex-06', flowVolume: 1.2 },
  { source: 'hsbc-05', target: 'atlas-09', flowVolume: 1.0 },
  { source: 'vsg-01', target: 'prime-07', flowVolume: 1.5 },
  { source: 'vsg-01', target: 'summit-12', flowVolume: 2.2 },
  { source: 'apex-06', target: 'summit-12', flowVolume: 1.0 },
  { source: 'jpm-02', target: 'db-03', flowVolume: 1.4 }
];
