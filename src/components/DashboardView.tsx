import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  TrendingDown, 
  ShieldAlert, 
  Zap 
} from 'lucide-react';
import { Institution, RiskEvent } from '../types';

interface DashboardViewProps {
  institutions: Institution[];
  events: RiskEvent[];
  onDeployHedge: () => void;
  onSelectInstitution: (inst: Institution) => void;
  entropy: number;
  overallScore: number;
}

export default function DashboardView({
  institutions,
  events,
  onDeployHedge,
  onSelectInstitution,
  entropy,
  overallScore
}: DashboardViewProps) {
  // Sparkline generator helper
  const generateSparklinePath = (data: number[], width: number, height: number) => {
    if (!data || data.length === 0) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min === 0 ? 1 : max - min;
    const xStep = width / (data.length - 1);
    
    return data.map((val, idx) => {
      const x = idx * xStep;
      const y = height - ((val - min) / range) * (height - 4) - 2;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
  };

  // Find hotspots
  const hotspots = institutions.filter(inst => inst.status !== 'stable').slice(0, 4);

  return (
    <div className="space-y-6">

      {/* Row 1: High Level Indicator Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-[#131b2e]/60 border border-[#3c4a42]/30 p-4 rounded-xl flex flex-col justify-between hover:border-[#4edea3]/30 transition-all">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Volatility Index (VIX)</span>
            <TrendingUp className="text-[#4edea3] w-4 h-4" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-semibold text-[#4edea3]">24.82</span>
            <span className="text-[10px] font-mono text-[#4edea3] bg-[#4edea3]/10 px-1.5 py-0.5 rounded">+1.4%</span>
          </div>
          <div className="w-full h-1 bg-[#2d3449] mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-[#4edea3] w-2/3" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-[#131b2e]/60 border border-[#ffb3ad]/20 p-4 rounded-xl flex flex-col justify-between hover:border-[#ffb3ad]/40 transition-all">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Liquidity Gap</span>
            <AlertTriangle className="text-[#ffb3ad] w-4 h-4" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-semibold text-[#ffb3ad]">-$14.2B</span>
            <span className="text-[10px] font-mono text-[#ffb3ad] bg-[#ffb3ad]/10 px-1.5 py-0.5 rounded">-8.2%</span>
          </div>
          <div className="w-full h-1 bg-[#2d3449] mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-[#ffb3ad] w-[75%]" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#131b2e]/60 border border-[#3c4a42]/30 p-4 rounded-xl flex flex-col justify-between hover:border-[#4edea3]/30 transition-all">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Interbank Spread</span>
            <Activity className="text-[#bbcabf] w-4 h-4" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-semibold text-white">12.5bps</span>
            <span className="text-[10px] font-mono text-[#4edea3] uppercase font-bold tracking-wider">STABLE</span>
          </div>
          <div className="w-full h-1 bg-[#2d3449] mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-[#bbcabf] w-1/4" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-[#131b2e]/60 border border-[#ffb95f]/20 p-4 rounded-xl flex flex-col justify-between hover:border-[#ffb95f]/40 transition-all">
          <div className="flex justify-between items-start">
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Leverage Ratio</span>
            <ShieldAlert className="text-[#ffb95f] w-4 h-4" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-mono text-2xl font-semibold text-[#ffb95f]">4.2x</span>
            <span className="text-[10px] font-mono text-[#ffb95f] bg-[#ffb95f]/10 px-1.5 py-0.5 rounded">CAUTION</span>
          </div>
          <div className="w-full h-1 bg-[#2d3449] mt-3 rounded-full overflow-hidden">
            <div className="h-full bg-[#ffb95f] w-1/2" />
          </div>
        </div>

      </div>

      {/* Row 2: Gauge & Contagion Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Systemic Risk Score Gauge */}
        <div className="lg:col-span-5 bg-[#131b2e]/40 border border-[#3c4a42]/30 p-6 rounded-xl relative overflow-hidden flex flex-col items-center justify-center min-h-[440px]">
          <h3 className="font-sans text-[11px] font-bold tracking-[0.2em] text-[#bbcabf] mb-8 uppercase text-center w-full">
            Systemic Risk Score
          </h3>
          
          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Outer Track Ring */}
              <circle 
                className="text-[#2d3449]" 
                cx="128" 
                cy="128" 
                fill="transparent" 
                r="105" 
                stroke="currentColor" 
                strokeWidth="10" 
              />
              {/* Active Indicator Arc */}
              <circle 
                className="text-[#4edea3] transition-all duration-1000" 
                cx="128" 
                cy="128" 
                fill="transparent" 
                r="105" 
                stroke="currentColor" 
                strokeWidth="14" 
                strokeDasharray="660"
                strokeDashoffset={((100 - overallScore) / 100) * 660}
                style={{ 
                  filter: 'drop-shadow(0 0 6px rgba(78, 222, 163, 0.4))'
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-[64px] font-black text-[#4edea3] leading-none">
                {overallScore.toFixed(1)}
              </span>
              <span className="font-sans text-[11px] font-bold text-[#4edea3]/80 mt-3 tracking-[0.15em]">
                {overallScore > 75 ? 'CRITICAL LEVEL' : overallScore > 40 ? 'ELEVATED LEVEL' : 'STABLE STATE'}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-8 w-full border-t border-[#3c4a42]/20 pt-6">
            <div className="text-center">
              <p className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] mb-1">VOLATILITY INDEX</p>
              <p className="font-mono text-lg font-semibold text-[#ffb95f]">+12.4%</p>
            </div>
            <div className="text-center border-l border-[#3c4a42]/20">
              <p className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] mb-1">LIQUIDITY GAP</p>
              <p className="font-mono text-lg font-semibold text-[#ffb3ad]">-$4.2B</p>
            </div>
          </div>
        </div>

        {/* Content Events Feed & Alerts */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          
          {/* Stress Hedges Callout */}
          <div className="bg-[#131b2e]/60 border-l-4 border-l-[#ffb3ad] border-[#3c4a42]/30 p-5 rounded-xl flex items-center justify-between">
            <div>
              <h4 className="font-sans font-bold text-base text-white">Stress Alert Triggered</h4>
              <p className="text-xs text-[#bbcabf] mt-1">Tier-1 Contagion Risk Detected across interbank lending books.</p>
            </div>
            <button 
              type="button"
              onClick={onDeployHedge}
              className="bg-[#ffb3ad]/10 text-[#ffb3ad] border border-[#ffb3ad]/30 px-5 py-2.5 rounded font-sans text-[10px] font-bold tracking-widest uppercase hover:bg-[#ffb3ad] hover:text-[#003824] transition-all cursor-pointer shadow-[0_0_12px_rgba(255,179,173,0.2)]"
            >
              Deploy Hedge
            </button>
          </div>

          {/* Activity Feed Container */}
          <div className="bg-[#131b2e]/60 border border-[#3c4a42]/30 rounded-xl flex flex-col flex-1 min-h-[300px]">
            <div className="p-4 border-b border-[#3c4a42]/20 flex justify-between items-center bg-[#131b2e]/30">
              <h3 className="font-sans text-[11px] font-bold tracking-[0.15em] text-[#bbcabf] uppercase">
                Real-Time Risk Events
              </h3>
              <div className="flex gap-2">
                <span className="bg-[#93000a]/20 border border-[#ffb4ab]/30 text-[#ffb4ab] px-2 py-0.5 rounded text-[9px] font-mono animate-pulse">
                  CRITICAL (2)
                </span>
                <span className="text-[10px] font-mono text-[#4edea3]">SCANNING PACKETS...</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[320px] custom-scrollbar">
              <table className="w-full text-left font-mono text-[11px] border-collapse">
                <thead className="sticky top-0 bg-[#171f33] z-10">
                  <tr className="text-[10px] text-[#bbcabf] opacity-80 border-b border-[#3c4a42]/20">
                    <th className="px-6 py-3 font-semibold">TIMESTAMP</th>
                    <th className="px-6 py-3 font-semibold">ENTITY ID</th>
                    <th className="px-6 py-3 font-semibold">EVENT TYPE</th>
                    <th className="px-6 py-3 font-semibold">SEVERITY</th>
                    <th className="px-6 py-3 font-semibold text-right">MAGNITUDE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3c4a42]/10">
                  {events.map((evt, idx) => (
                    <tr 
                      key={idx}
                      className="hover:bg-[#4edea3]/5 transition-colors cursor-pointer"
                      onClick={() => {
                        const target = institutions.find(i => i.id === evt.entityId || i.name === evt.institution);
                        if (target) onSelectInstitution(target);
                      }}
                    >
                      <td className="px-6 py-3.5 text-[#bbcabf]">{evt.timestamp}</td>
                      <td className="px-6 py-3.5 text-[#4edea3] hover:underline font-bold">{evt.entityId}</td>
                      <td className="px-6 py-3.5 text-white">{evt.eventType}</td>
                      <td className="px-6 py-3.5">
                        <span className={`px-2 py-0.5 rounded border text-[9px] ${
                          evt.severity === 'CRITICAL' 
                            ? 'bg-[#93000a]/20 border-[#ffb4ab]/30 text-[#ffb4ab]' 
                            : evt.severity === 'HIGH' 
                              ? 'bg-[#ee9800]/10 border-[#ffb95f]/30 text-[#ffb95f]' 
                              : 'bg-[#4edea3]/10 border-[#4edea3]/30 text-[#4edea3]'
                        }`}>
                          {evt.severity}
                        </span>
                      </td>
                      <td className={`px-6 py-3.5 text-right font-bold ${evt.magnitude.startsWith('-') ? 'text-[#ffb3ad]' : 'text-[#4edea3]'}`}>
                        {evt.magnitude}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

      {/* Row 3: Institutional Hotspots */}
      <div>
        <div className="flex justify-between items-end pb-3">
          <div>
            <h2 className="font-sans font-bold text-lg text-white">Institutional Hotspots</h2>
            <p className="text-xs text-[#bbcabf]">Key systemic nodes undergoing heightened volatility</p>
          </div>
          <span className="bg-[#171f33] border border-[#3c4a42]/30 px-3 py-1 rounded text-[10px] font-mono text-[#4edea3] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3] animate-pulse" /> LIVE STREAMING
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotspots.map((inst, idx) => (
            <div 
              key={idx}
              className="bg-[#131b2e]/60 border border-[#3c4a42]/30 hover:border-[#4edea3]/40 p-4 rounded-xl flex flex-col justify-between cursor-pointer transition-all group"
              onClick={() => onSelectInstitution(inst)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#dae2fd] group-hover:text-[#4edea3] transition-colors">
                    {inst.name}
                  </h4>
                  <span className="font-mono text-[10px] text-[#bbcabf] uppercase tracking-wider">{inst.ticker}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                  inst.status === 'critical' 
                    ? 'bg-[#93000a]/20 border border-[#ffb1ab]/20 text-[#ffb1ab]' 
                    : 'bg-[#ee9800]/10 border border-[#ffb95f]/20 text-[#ffb95f]'
                }`}>
                  {inst.status.toUpperCase()}
                </span>
              </div>

              {/* Responsive Sparkline Chart */}
              <div className="h-12 w-full opacity-60 group-hover:opacity-100 transition-opacity my-2">
                <svg className="w-full h-full" viewBox="0 0 200 48" preserveAspectRatio="none">
                  <path 
                    d={generateSparklinePath(inst.volatilityHistory, 200, 48)}
                    fill="none"
                    stroke={inst.status === 'critical' ? '#ffb3ad' : '#ffb95f'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="connection-line"
                  />
                </svg>
              </div>

              <div className="mt-4 flex justify-between border-t border-[#3c4a42]/20 pt-3 text-xs">
                <div>
                  <span className="text-[#bbcabf] font-sans text-[10px] block uppercase font-bold tracking-widest">Exposure</span>
                  <span className="font-mono font-bold text-white">${inst.exposure.toFixed(1)}T</span>
                </div>
                <div className="text-right">
                  <span className="text-[#bbcabf] font-sans text-[10px] block uppercase font-bold tracking-widest">Risk Factor</span>
                  <span className={`font-mono font-bold ${inst.status === 'critical' ? 'text-[#ffb1ab]' : 'text-[#ffb95f]'}`}>
                    {inst.contagionPotential.toFixed(1)}/10
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
