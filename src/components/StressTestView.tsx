import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  HelpCircle, 
  Settings2, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  ArrowRight,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { Institution, SimulationConfig } from '../types';
import { HISTORICAL_PRESETS } from '../data';

interface StressTestViewProps {
  institutions: Institution[];
  initialConfig: SimulationConfig;
  onRunSimulation: (conf: SimulationConfig) => void;
}

export default function StressTestView({ 
  institutions, 
  initialConfig, 
  onRunSimulation 
}: StressTestViewProps) {
  
  const [interestRate, setInterestRate] = useState(initialConfig.interestRateHike);
  const [liquidity, setLiquidity] = useState(initialConfig.liquidityCrunch);
  const [equity, setEquity] = useState(initialConfig.equityDrawdown);
  const [secondaryContagion, setSecondaryContagion] = useState(initialConfig.includeSecondaryContagion);
  const [regulatoryResponse, setRegulatoryResponse] = useState(initialConfig.automatedRegulatoryResponse);
  const [patientZero, setPatientZero] = useState<Institution>(
    institutions.find(i => i.id === initialConfig.patientZeroId) || institutions[0]
  );

  // States for dynamic derived risk calculations
  const [totalImpact, setTotalImpact] = useState(12.4);
  const [daysToCrisis, setDaysToCrisis] = useState(14.2);
  const [criticalBanksCount, setCriticalBanksCount] = useState(3);
  const [insuranceStressedPercent, setInsuranceStressedPercent] = useState(62);

  // AI Advisor status states
  const [aiReport, setAiReport] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [hasLoadedReport, setHasLoadedReport] = useState(false);

  // Trigger dynamic state recomputations based on sliders
  useEffect(() => {
    // Math formulas to make simulation feel realistic
    const scale = (interestRate / 200) + (liquidity / 15) + (equity / 25);
    const calculatedImpact = Math.min(24.8, 1.2 + scale * (patientZero.exposure * 0.8));
    const calculatedDays = Math.max(1.5, 30.0 - scale * 3.2);
    const calculatedCritical = Math.min(institutions.length, Math.floor(scale * 1.5));
    const calculatedInsurance = Math.min(100, Math.floor(35 + scale * 8));

    setTotalImpact(parseFloat(calculatedImpact.toFixed(1)));
    setDaysToCrisis(parseFloat(calculatedDays.toFixed(1)));
    setCriticalBanksCount(calculatedCritical);
    setInsuranceStressedPercent(calculatedInsurance);
  }, [interestRate, liquidity, equity, patientZero, institutions]);

  // Handle Preset selection
  const handleApplyPreset = (presetId: string) => {
    const preset = HISTORICAL_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    setInterestRate(preset.config.interestRateHike);
    setLiquidity(preset.config.liquidityCrunch);
    setEquity(preset.config.equityDrawdown);
    setSecondaryContagion(preset.config.includeSecondaryContagion);
    setRegulatoryResponse(preset.config.automatedRegulatoryResponse);
    
    const matchedPZ = institutions.find(i => i.id === preset.config.patientZeroId);
    if (matchedPZ) {
      setPatientZero(matchedPZ);
    }
    
    // Clear last report to prompt regeneration on manual click
    setAiReport('');
    setHasLoadedReport(false);
  };

  // Call dynamic Server-side Gemini endpoint /api/analyze for live AI report
  const handleFetchAiAnalysis = async () => {
    setIsLoadingAi(true);
    setAiReport('');
    setHasLoadedReport(false);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientZero: { name: patientZero.name, score: patientZero.contagionPotential },
          interestRateHike: interestRate,
          liquidityCrunch: liquidity,
          equityDrawdown: equity,
          secondaryContagion,
          regulatoryResponse
        })
      });

      const data = await response.json();
      if (data.success) {
        setAiReport(data.text);
        setHasLoadedReport(true);
      } else {
        setAiReport("Unable to contact live AI Analyst. Check console output logs or verify GEMINI_API_KEY.");
      }
    } catch (err: any) {
      console.error(err);
      setAiReport("Server failed to respond to analysis requests. Validate local node server logs.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      
      {/* 1. Left Panel: Shock Variable Controls */}
      <div className="lg:col-span-4 bg-[#131b2e]/60 border border-[#3c4a42]/30 p-5 rounded-xl flex flex-col justify-between">
        
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-2 pb-3 border-b border-[#3c4a42]/20">
            <Settings2 className="text-[#4edea3] w-4.5 h-4.5" />
            <h3 className="font-sans font-black text-xs tracking-[0.15em] text-[#dae2fd] uppercase">SHOCK CAPABILITY PARAMETERS</h3>
          </div>

          {/* Historical Presets Capsule */}
          <div>
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase block mb-3">HISTORICAL PRESETS</span>
            <div className="flex flex-col gap-2">
              {HISTORICAL_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.id}
                  onClick={() => handleApplyPreset(preset.id)}
                  className="w-full text-left bg-[#171f33]/80 hover:bg-[#2d3449] border border-[#3c4a42]/20 py-2.5 px-4 rounded-lg flex flex-col gap-0.5 group transition-colors cursor-pointer"
                >
                  <span className="font-sans font-semibold text-xs text-white group-hover:text-[#4edea3] transition-colors">
                    {preset.name}
                  </span>
                  <span className="font-mono text-[9px] text-[#bbcabf]">{preset.description}</span>
                </button>
              ))}
            </div>
          </div>

          <hr className="border-[#3c4a42]/20" />

          {/* Patient Zero Selection */}
          <div>
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase block mb-2">Patient Zero (Default G-SIFI Source)</span>
            <select
              value={patientZero.id}
              onChange={(e) => {
                const target = institutions.find(i => i.id === e.target.value);
                if (target) setPatientZero(target);
              }}
              className="w-full bg-[#171f33] border border-[#3c4a42]/30 rounded-lg py-2.5 px-3 text-[#dae2fd] font-mono text-xs focus:outline-none focus:border-[#4edea3]"
            >
              {institutions.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.name} ({inst.ticker})
                </option>
              ))}
            </select>
          </div>

          {/* Sliders Stack */}
          <div className="space-y-4">
            
            {/* Slider 1 */}
            <div>
              <div className="flex justify-between mb-1 text-[10px] font-mono scale-95 origin-left">
                <span className="text-[#bbcabf] font-bold">INTEREST RATE HIKE</span>
                <span className="text-[#4edea3] font-bold">+{interestRate} bps</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="400" 
                step="25"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-1 bg-[#2d3449] rounded-lg appearance-none cursor-pointer accent-[#4edea3]"
              />
            </div>

            {/* Slider 2 */}
            <div>
              <div className="flex justify-between mb-1 text-[10px] font-mono scale-95 origin-left">
                <span className="text-[#bbcabf] font-bold">COLLATERAL LIQUIDITY CRUNCH</span>
                <span className="text-[#ffb3ad] font-bold">-{liquidity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="50" 
                value={liquidity}
                onChange={(e) => setLiquidity(Number(e.target.value))}
                className="w-full h-1 bg-[#2d3449] rounded-lg appearance-none cursor-pointer accent-[#ffb3ad]"
              />
            </div>

            {/* Slider 3 */}
            <div>
              <div className="flex justify-between mb-1 text-[10px] font-mono scale-95 origin-left">
                <span className="text-[#bbcabf] font-bold">EQUITY DRAWDOWN</span>
                <span className="text-[#ffb95f] font-bold">-{equity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="80" 
                value={equity}
                onChange={(e) => setEquity(Number(e.target.value))}
                className="w-full h-1 bg-[#2d3449] rounded-lg appearance-none cursor-pointer accent-[#ffb95f]"
              />
            </div>

          </div>

          <hr className="border-[#3c4a42]/20" />

          {/* Checkbox Switches */}
          <div className="space-y-2 text-xs">
            
            <label className="flex items-center gap-3 text-[#bbcabf] cursor-pointer">
              <input 
                type="checkbox" 
                checked={secondaryContagion}
                onChange={(e) => setSecondaryContagion(e.target.checked)}
                className="rounded border-[#3c4a42]/50 accent-[#4edea3] w-4 h-4 bg-[#171f33]"
              />
              <span className="font-sans">Include Secondary Contagion</span>
            </label>

            <label className="flex items-center gap-3 text-[#bbcabf] cursor-pointer">
              <input 
                type="checkbox" 
                checked={regulatoryResponse}
                onChange={(e) => setRegulatoryResponse(e.target.checked)}
                className="rounded border-[#3c4a42]/50 accent-[#4edea3] w-4 h-4 bg-[#171f33]"
              />
              <span className="font-sans">Automated Regulatory SIFI Response</span>
            </label>

          </div>

        </div>

        {/* Immediate Run button */}
        <div className="pt-6 mt-6 border-t border-[#3c4a42]/15">
          <button
            type="button"
            onClick={() => {
              onRunSimulation({
                patientZeroId: patientZero.id,
                interestRateHike: interestRate,
                liquidityCrunch: liquidity,
                equityDrawdown: equity,
                includeSecondaryContagion: secondaryContagion,
                automatedRegulatoryResponse: regulatoryResponse,
                contagionSpeed: 2.0,
                leverageRatioLimit: 20
              });
              handleFetchAiAnalysis();
            }}
            className="w-full bg-[#4edea3] text-[#003824] py-3.5 rounded-lg flex items-center justify-center gap-2 font-sans font-black text-xs tracking-[0.15em] hover:brightness-110 uppercase cursor-pointer transition-all shadow-[0_0_12px_rgba(78,222,163,0.3)]"
          >
            <Flame className="w-4 h-4 fill-current animate-pulse" />
            <span>RUN STRESS FORECAST</span>
          </button>
        </div>

      </div>

      {/* 2. Middle Panel: Screen Propagation Micro Grid */}
      <div className="lg:col-span-4 bg-[#131b2e]/60 border border-[#3c4a42]/30 p-5 rounded-xl flex flex-col">
        
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#3c4a42]/20">
          <Activity className="text-[#ffb95f] w-4.5 h-4.5" />
          <h3 className="font-sans font-black text-xs tracking-[0.15em] text-[#dae2fd] uppercase">CASCADE ROUTING GRID</h3>
        </div>

        {/* Vector SVG schematic containing linked circles mimicking node_01, node_02, leh_sys */}
        <div className="flex-1 bg-[#060e20] border border-[#3c4a42]/35 rounded-xl flex items-center justify-center relative py-6 overflow-hidden min-h-[320px]">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4edea3 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          
          <svg className="w-full h-full max-h-[380px]" viewBox="0 0 240 280">
            {/* Grid connecting path lines */}
            <line x1="120" y1="50" x2="60" y2="120" stroke="#3c4a42" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="120" y1="50" x2="180" y2="120" stroke="#3c4a42" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="60" y1="120" x2="120" y2="200" stroke="#ffb3ad" strokeWidth="2" className="connection-line" />
            <line x1="180" y1="120" x2="120" y2="200" stroke="#ffb95f" strokeWidth="1.5" />
            <line x1="120" y1="200" x2="120" y2="250" stroke="#ffb3ad" strokeWidth="2.5" className="connection-line" style={{ animationDuration: '0.8s' }} />

            {/* NODE_01 (Stable) */}
            <g transform="translate(120, 50)">
              <circle r="16" fill="#0b1326" stroke="#4edea3" strokeWidth="1.5" />
              <text fill="#4edea3" fontFamily="JetBrains Mono" fontSize="7" textAnchor="middle" y="2.5">NODE_01</text>
            </g>

            {/* LEH_SYS (Warning) */}
            <g transform="translate(60, 120)">
              <circle r="18" fill="#0b1326" stroke="#ffb3ad" strokeWidth="2" />
              <text fill="#ff3b30" fontFamily="JetBrains Mono" fontSize="7" textAnchor="middle" y="2.5">LEH_SYS</text>
            </g>

            {/* NODE_02 (Stressed) */}
            <g transform="translate(180, 120)">
              <circle r="16" fill="#0b1326" stroke="#ffb95f" strokeWidth="1.5" />
              <text fill="#ffb95f" fontFamily="JetBrains Mono" fontSize="7" textAnchor="middle" y="2.5">NODE_02</text>
            </g>

            {/* PRIMARY IMP (Patient Zero critical) */}
            <g transform="translate(120, 200)">
              <circle r="22" fill="#0b1326" stroke="#ff3b30" strokeWidth="2" className="animate-pulse" />
              <text fill="#ffb1ab" fontFamily="JetBrains Mono" fontSize="8" fontWeight="bold" textAnchor="middle" y="3">ZERO_SRC</text>
            </g>

            {/* PROPAGATED LINK OUT */}
            <g transform="translate(120, 250)">
              <circle r="12" fill="#0b1326" stroke="#ffb3ad" strokeWidth="1.5" />
              <text fill="#ffb3ad" fontFamily="JetBrains Mono" fontSize="6" textAnchor="middle" y="2">COLL_S</text>
            </g>
          </svg>
        </div>

        <div className="mt-4 p-3 bg-[#171f33] rounded-lg border border-[#3c4a42]/25">
          <p className="font-mono text-[10px] text-[#bbcabf] uppercase text-center">
            CONTAGION TARGET FLOW: USA ➔ EUR ➔ UK
          </p>
        </div>

      </div>

      {/* 3. Right Panel: Results & Impact metrics */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Statistics Capsule Card */}
        <div className="bg-[#131b2e]/60 border border-[#3c4a42]/30 p-5 rounded-xl space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#3c4a42]/20">
            <TrendingUp className="text-[#ffb3ad] w-4.5 h-4.5" />
            <h3 className="font-sans font-black text-xs tracking-[0.15em] text-[#dae2fd] uppercase">ESTIMATED SYSTEM IMPACTS</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-[#060e20] border border-[#ffb3ad]/20 rounded-lg">
              <span className="font-sans text-[9px] font-bold text-[#bbcabf] uppercase tracking-wider block mb-1">TOTAL SYSTEM IMPACT</span>
              <span className="font-mono text-xl font-bold text-[#ffb1ab]">${totalImpact}T</span>
            </div>

            <div className="p-3 bg-[#060e20] border border-[#3c4a42]/30 rounded-lg">
              <span className="font-sans text-[9px] font-bold text-[#bbcabf] uppercase tracking-wider block mb-1">DAYS TO CRISIS</span>
              <span className="font-mono text-xl font-bold text-white">{daysToCrisis} days</span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between font-mono text-[11px] border-b border-[#3c4a42]/10 pb-1">
              <span className="text-[#bbcabf]">Critical SIB Defaults:</span>
              <span className="text-[#ffb1ab] font-bold">{criticalBanksCount} G-SIBs</span>
            </div>
            
            <div className="flex justify-between font-mono text-[11px] border-b border-[#3c4a42]/10 pb-1">
              <span className="text-[#bbcabf]">Insurance Under stress:</span>
              <span className="text-[#ffb95f] font-bold">{insuranceStressedPercent}% Stressed</span>
            </div>

            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-[#bbcabf]">Regulatory Reserves:</span>
              <span className="text-[#4edea3] font-bold">{regulatoryResponse ? "COMMITTED" : "UNACTIVATED"}</span>
            </div>
          </div>
        </div>

        {/* Gemini AI Advisory Module */}
        <div className="bg-[#131b2e]/60 border border-[#4edea3]/30 p-5 rounded-xl flex-1 flex flex-col">
          <div className="flex items-center justify-between pb-3 border-b border-[#3c4a42]/20 mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-[#4edea3] w-4.5 h-4.5" />
              <h3 className="font-sans font-black text-xs tracking-[0.15em] text-[#4edea3] uppercase">
                AI Systemic Advisor
              </h3>
            </div>
            <span className="font-mono text-[9px] bg-[#4edea3]/10 text-[#4edea3] border border-[#4edea3]/30 px-2 py-0.5 rounded uppercase">
              Gemini 3.5 Active
            </span>
          </div>

          <div className="flex-1 bg-[#060e20] border border-[#3c4a42]/20 p-4 rounded-lg flex flex-col gap-3 overflow-y-auto max-h-[300px]">
            
            {isLoadingAi ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-pulse">
                <Cpu className="text-[#4edea3] w-8 h-8 spin mb-3" />
                <span className="font-mono text-xs text-[#bbcabf]">RUNNING MACRO EVALUATION CYCLES...</span>
              </div>
            ) : hasLoadedReport ? (
              <div className="markdown-body font-sans text-xs text-[#dae2fd] leading-relaxed whitespace-pre-line text-left">
                {aiReport}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-[#bbcabf]">
                <Sparkles className="text-[#4edea3]/40 w-10 h-10 mb-2" />
                <p className="font-sans text-xs">Shock parameters changed.</p>
                <button 
                  type="button"
                  onClick={handleFetchAiAnalysis}
                  className="mt-3 bg-[#4edea3]/10 hover:bg-[#4edea3]/20 text-[#4edea3] border border-[#4edea3]/30 font-sans font-bold text-[10px] tracking-widest px-4 py-2.5 rounded uppercase transition-all shadow-[0_0_8px_rgba(78,222,163,0.15)] cursor-pointer"
                >
                  Generate Macro Analysis
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
