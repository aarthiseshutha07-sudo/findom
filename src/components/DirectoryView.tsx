import React, { useState } from 'react';
import { 
  Building, 
  ChevronRight, 
  Filter, 
  Bolt, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  FileText,
  X,
  ShieldCheck
} from 'lucide-react';
import { Institution } from '../types';

interface DirectoryViewProps {
  institutions: Institution[];
  onSelectInstitution: (inst: Institution) => void;
  selectedInst: Institution | null;
  onCloseSidePanel: () => void;
}

export default function DirectoryView({
  institutions,
  onSelectInstitution,
  selectedInst,
  onCloseSidePanel
}: DirectoryViewProps) {
  const [filterJurisdiction, setFilterJurisdiction] = useState<string>('ALL');
  const [showHighLeverageOnly, setShowHighLeverageOnly] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');

  // Handle deleveraging feedback
  const [deleveragingStates, setDeleveragingStates] = useState<Record<string, boolean>>({});

  const triggerDeleveraging = (instId: string) => {
    setDeleveragingStates(prev => ({ ...prev, [instId]: true }));
    setTimeout(() => {
      setDeleveragingStates(prev => ({ ...prev, [instId]: false }));
      alert(`Emergency macroprudential intervention command sent. Deleveraging initialized for select books of G-SIB.`);
    }, 1500);
  };

  const generateSparkline = (data: number[]) => {
    if (!data || data.length === 0) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min === 0 ? 1 : max - min;
    const xStep = 100 / (data.length - 1);
    
    return data.map((val, idx) => {
      const x = idx * xStep;
      const y = 20 - ((val - min) / range) * 16 - 2;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  // Filter listed institutions
  const filtered = institutions.filter(inst => {
    const matchesSearch = inst.name.toLowerCase().includes(search.toLowerCase()) || 
                          inst.ticker.toLowerCase().includes(search.toLowerCase());
    
    const matchesJurisdiction = filterJurisdiction === 'ALL' || inst.jurisdiction === filterJurisdiction;
    const matchesLeverage = !showHighLeverageOnly || inst.leverageRatio > 8.0;

    return matchesSearch && matchesJurisdiction && matchesLeverage;
  });

  return (
    <div className="flex h-full overflow-hidden">
      
      {/* Primary List Section */}
      <section className="flex-1 flex flex-col pr-0 overflow-y-auto custom-scrollbar">
        
        <div className="mb-6">
          <h2 className="font-sans font-bold text-2xl text-[#4edea3] mb-1">
            Global Systemically Important Banks (G-SIBs)
          </h2>
          <p className="text-xs text-[#bbcabf] max-w-2xl leading-relaxed">
            Real-time surveillance of global Tier 1 systemic risk factor portfolios. Basel III metrics synchronized with central bank regulatory reports.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap gap-4 mb-6 items-center">
          
          {/* Jurisdiction custom dropdown */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#171f33] rounded-lg border border-[#3c4a42]/30 text-white text-xs">
            <Filter className="w-3.5 h-3.5 text-[#4edea3]" />
            <select 
              value={filterJurisdiction}
              onChange={(e) => setFilterJurisdiction(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-[#dae2fd] cursor-pointer"
            >
              <option value="ALL">All Jurisdictions</option>
              <option value="USA">USA</option>
              <option value="EUR">continental Europe</option>
              <option value="UK">United Kingdom</option>
              <option value="FRA">France</option>
              <option value="GER">Germany</option>
              <option value="SG">Singapore</option>
            </select>
          </div>

          {/* High Leverage Button */}
          <button 
            type="button"
            onClick={() => setShowHighLeverageOnly(!showHighLeverageOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-sans font-bold transition-all cursor-pointer ${
              showHighLeverageOnly 
                ? 'bg-[#4edea3]/20 border-[#4edea3] text-[#4edea3]' 
                : 'bg-[#171f33] border-[#3c4a42]/30 text-white'
            }`}
          >
            <Bolt className="w-3.5 h-3.5" />
            <span>High Leverage Only</span>
          </button>

          {/* Local Search inside panel */}
          <div className="flex items-center bg-[#060e20] border border-[#3c4a42]/30 rounded-lg px-3 py-1.5 relative w-56 text-[#dae2fd] ml-auto">
            <Search className="w-3.5 h-3.5 text-[#bbcabf] mr-2" />
            <input 
              type="text" 
              placeholder="Filter by name/ticker..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-none text-xs focus:outline-none text-[#dae2fd] w-full"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-[#bbcabf]">
              DISPLAYING {filtered.length} NODES
            </span>
          </div>

        </div>

        {/* High Density Surveillance Table */}
        <div className="bg-[#131b2e]/60 border border-[#3c4a42]/20 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#2d3449]/55 border-b border-[#3c4a42]/20 text-[10px] text-[#bbcabf] uppercase tracking-wider font-sans font-bold">
                <th className="px-5 py-3.5">Institution Name</th>
                <th className="px-5 py-3.5">Health Score</th>
                <th className="px-5 py-3.5">Leverage Ratio</th>
                <th className="px-5 py-3.5">Exposure (USD)</th>
                <th className="px-5 py-3.5">24h Volatility</th>
                <th className="px-5 py-3.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c4a42]/10 font-mono text-xs">
              {filtered.map((inst) => {
                const color = inst.status === 'critical' ? '#ffb3ad' : inst.status === 'warning' ? '#ffb95f' : '#4edea3';

                return (
                  <tr 
                    key={inst.id}
                    className={`hover:bg-[#4edea3]/5 transition-colors cursor-pointer group ${selectedInst?.id === inst.id ? 'bg-[#4edea3]/5' : ''}`}
                    onClick={() => onSelectInstitution(inst)}
                  >
                    {/* Name column */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 flex items-center justify-center rounded border ${
                          inst.status === 'critical' 
                            ? 'border-[#ffb3ad]/40 bg-[#ffb3ad]/5' 
                            : inst.status === 'warning' 
                              ? 'border-[#ffb95f]/40 bg-[#ffb95f]/5' 
                              : 'border-[#3c4a42]/40 bg-[#131b2e]'
                        }`}>
                          <Building className="w-4 h-4" style={{ color }} />
                        </div>
                        <div>
                          <div className="font-sans font-semibold text-sm text-white group-hover:text-[#4edea3] transition-all">
                            {inst.name}
                          </div>
                          <div className="text-[10px] text-[#bbcabf] opacity-80 uppercase tracking-wide">
                            {inst.country} | G-SIB Bucket {inst.bucket}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Progress Bar Health */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-24 bg-[#060e20] rounded-full overflow-hidden">
                          <div 
                            className="h-full transition-all duration-500" 
                            style={{ 
                              width: `${inst.healthScore}%`,
                              backgroundColor: color
                            }} 
                          />
                        </div>
                        <span className="font-bold text-xs" style={{ color }}>{inst.healthScore.toFixed(1)}</span>
                      </div>
                    </td>

                    {/* Leverage */}
                    <td className="px-5 py-4">
                      <span className={inst.status === 'critical' ? 'text-[#ffb1ab] font-bold' : inst.status === 'warning' ? 'text-[#ffb95f]' : 'text-[#dae2fd]'}>
                        {inst.leverageRatio > 10 ? `${inst.leverageRatio.toFixed(1)}x` : `${inst.leverageRatio.toFixed(2)}%`}
                      </span>
                    </td>

                    {/* Exposure */}
                    <td className="px-5 py-4 text-[#dae2fd]">${inst.exposure.toFixed(2)}T</td>

                    {/* Miniature sparkline */}
                    <td className="px-5 py-4">
                      <div className="h-6 w-24 opacity-75 group-hover:opacity-100 transition-opacity">
                        <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                          <path 
                            d={generateSparkline(inst.volatilityHistory)}
                            fill="none"
                            stroke={color}
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </td>

                    {/* Right click actions */}
                    <td className="px-5 py-4 text-right">
                      <ChevronRight className="w-4 h-4 text-[#bbcabf] group-hover:text-[#4edea3] group-hover:translate-x-1 transition-all inline-block" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* SIFI Quick Analysis Drawer (Slide over side panel) */}
      {selectedInst && (
        <aside className="w-96 h-full bg-[#131b2e] border-l border-[#3c4a42]/20 p-6 flex flex-col gap-6 overflow-y-auto custom-scrollbar shrink-0 ml-6 rounded-xl animate-fade-in">
          
          <div className="flex justify-between items-start">
            <div>
              <span className={`px-2 py-0.5 font-sans text-[9px] font-bold tracking-widest border rounded uppercase ${
                selectedInst.status === 'critical' 
                  ? 'bg-[#93000a]/20 border-[#ffb4ab]/40 text-[#ffb1ab]' 
                  : selectedInst.status === 'warning'
                    ? 'bg-[#ee9800]/10 border-[#ffb95f]/40 text-[#ffb95f]'
                    : 'bg-[#4edea3]/10 border-[#4edea3]/40 text-[#4edea3]'
              }`}>
                {selectedInst.status === 'critical' ? 'High Risk SIFI' : selectedInst.status === 'warning' ? 'Elevated Alert' : 'Stable Node'}
              </span>
              <h3 className="font-sans font-bold text-lg text-white mt-3 leading-snug">
                {selectedInst.name}
              </h3>
              <p className="font-mono text-xs text-[#bbcabf] uppercase tracking-wider">HQ: {selectedInst.country}</p>
            </div>
            
            <button 
              type="button"
              onClick={onCloseSidePanel}
              className="text-[#bbcabf] hover:text-white p-1 hover:bg-[#2d3449]/50 rounded transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* SIFI Central visual representation */}
          <div className="aspect-video w-full rounded-xl bg-[#060e20] border border-[#3c4a42]/30 relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4edea3 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center mb-2 animate-pulse ${
                selectedInst.status === 'critical' ? 'border-[#ffb3ad] bg-[#ffb3ad]/10' : 'border-[#4edea3] bg-[#4edea3]/10'
              }`}>
                <Building className={selectedInst.status === 'critical' ? 'text-[#ffb3ad]' : 'text-[#4edea3]'} />
              </div>
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-center text-[#bbcabf]">
                Contagion Potential: {selectedInst.contagionPotential > 8 ? 'CRITICAL' : selectedInst.contagionPotential > 5 ? 'STRESSED' : 'RESILIENT'}
              </span>
              <span className="text-[10px] font-mono text-[#bbcabf] opacity-60">SCORE: {selectedInst.contagionPotential.toFixed(1)}/10</span>
            </div>
          </div>

          {/* Quick Metrics Breakdown list */}
          <div className="space-y-4">
            
            <div className="p-4 bg-[#2d3449]/30 border border-[#3c4a42]/30 rounded-lg">
              <div className="flex justify-between items-center mb-3">
                <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Surveillance Metrics</span>
                <span className="font-mono text-xs font-bold text-[#4edea3]">LCR compliant</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-sans text-[10px] font-bold text-[#bbcabf] uppercase">Inter-bank Lending</p>
                  <p className="font-mono text-sm font-bold text-white mt-0.5">${selectedInst.interbankLending.toFixed(1)}B</p>
                </div>
                <div>
                  <p className="font-sans text-[10px] font-bold text-[#bbcabf] uppercase">Derivative Gross</p>
                  <p className="font-mono text-sm font-bold text-white mt-0.5">${selectedInst.derivativeGross.toFixed(1)}T</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#2d3449]/30 border border-[#3c4a42]/30 rounded-lg">
              <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] block mb-3 uppercase">
                EXPOSURE METRIC BREAKDOWN
              </span>
              
              <div className="space-y-3 text-xs">
                {/* Metric A */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#bbcabf] font-sans">Cross-Jurisdictional Activity</span>
                    <span className="text-[#4edea3] font-bold">HIGH</span>
                  </div>
                  <div className="h-1 bg-[#060e20] rounded-full overflow-hidden">
                    <div className="h-full bg-[#4edea3] w-[92%]" />
                  </div>
                </div>

                {/* Metric B */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#bbcabf] font-sans">Substitutability (Infrastructure)</span>
                    <span className="text-[#ffb95f] font-bold">MODERATE</span>
                  </div>
                  <div className="h-1 bg-[#060e20] rounded-full overflow-hidden">
                    <div className="h-full bg-[#ffb95f] w-[55%]" />
                  </div>
                </div>

                {/* Metric C */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#bbcabf] font-sans">Complexity (Level 3 Assets)</span>
                    <span className="text-[#ffb3ad] font-bold">CRITICAL</span>
                  </div>
                  <div className="h-1 bg-[#060e20] rounded-full overflow-hidden">
                    <div className="h-full bg-[#ffb3ad] w-[88%]" />
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Action Trigger Panels */}
          <div className="mt-auto space-y-3">
            <button 
              type="button"
              onClick={() => triggerDeleveraging(selectedInst.id)}
              disabled={deleveragingStates[selectedInst.id]}
              className="w-full py-3 bg-[#ffb3ad] disabled:opacity-50 text-[#003824] font-sans font-bold text-[10px] tracking-widest rounded-lg flex items-center justify-center gap-2 hover:brightness-110 uppercase cursor-pointer transition-all shadow-[0_0_12px_rgba(255,179,173,0.3)]"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{deleveragingStates[selectedInst.id] ? "DELEVERAGING INITIALIZED..." : "INITIATE DELEVERAGING"}</span>
            </button>

            <button 
              type="button"
              className="w-full py-3 border border-[#3c4a42] text-white font-sans font-bold text-[10px] tracking-widest rounded-lg flex items-center justify-center gap-2 hover:bg-[#2d3449]/50 uppercase cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>GENERATE RISK REPORT</span>
            </button>
          </div>

        </aside>
      )}

    </div>
  );
}
