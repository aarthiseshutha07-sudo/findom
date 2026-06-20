import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import DominoPathView from './components/DominoPathView';
import DirectoryView from './components/DirectoryView';
import StressTestView from './components/StressTestView';
import Footer from './components/Footer';
import { 
  INITIAL_INSTITUTIONS, 
  INITIAL_EVENTS, 
  GRAPH_NODES_INIT, 
  GRAPH_LINKS 
} from './data';
import { Institution, RiskEvent, SimulationConfig, SimulationNode, SimulationLink } from './types';
import { Terminal, ShieldX, CheckCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Structured State Machines
  const [institutions, setInstitutions] = useState<Institution[]>(INITIAL_INSTITUTIONS);
  const [events, setEvents] = useState<RiskEvent[]>(INITIAL_EVENTS);
  const [nodes, setNodes] = useState<SimulationNode[]>(GRAPH_NODES_INIT);
  const [links, setLinks] = useState<SimulationLink[]>(GRAPH_LINKS);
  
  const [selectedInst, setSelectedInst] = useState<Institution | null>(null);

  // Systemic Entropy & score calculations
  const [entropy, setEntropy] = useState<number>(0.22);
  const [overallScore, setOverallScore] = useState<number>(72.0);

  // Intervention modal states
  const [showInterventionModal, setShowInterventionModal] = useState<boolean>(false);
  const [interventionLogs, setInterventionLogs] = useState<string[]>([]);
  const [isInterventionCompleted, setIsInterventionCompleted] = useState<boolean>(false);

  // Dynamically compute global Systemic Risk Score based on active critical/warning counts
  useEffect(() => {
    const criticalCount = institutions.filter(i => i.status === 'critical').length;
    const warningCount = institutions.filter(i => i.status === 'warning').length;
    const scoreVal = Math.min(100, 42.0 + (criticalCount * 14.2) + (warningCount * 6.5));
    setOverallScore(parseFloat(scoreVal.toFixed(1)));
  }, [institutions]);

  // Handle global search "Trace Entity" term filter
  useEffect(() => {
    if (!searchTerm) return;
    const found = institutions.find(
      i => i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           i.ticker.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (found) {
      setSelectedInst(found);
      setActiveTab('directory');
    }
  }, [searchTerm, institutions]);

  // Command Action: Deploy Hedge
  const handleDeployHedge = () => {
    setInstitutions(prev => prev.map(inst => {
      if (inst.status === 'critical') {
        return { ...inst, status: 'warning', healthScore: Math.min(95, inst.healthScore + 20) };
      }
      if (inst.status === 'warning') {
        return { ...inst, status: 'stable', healthScore: Math.min(98, inst.healthScore + 15) };
      }
      return inst;
    }));

    // Insert risk intervention event log
    const nowStamp = new Date().toTimeString().split(' ')[0] + '.' + Math.floor(Math.random() * 100);
    const newEvt: RiskEvent = {
      timestamp: nowStamp,
      entityId: 'SYS-HEDGE-99',
      eventType: 'SYSTEMIC HEDGE APPLIED',
      severity: 'NORMAL',
      institution: 'Risk Mitigation Desk',
      magnitude: '+$4.2B',
      statusString: 'LOGGED'
    };

    setEvents(prev => [newEvt, ...prev]);
    alert("Systemic Liquidity Hedge applied. Lowered interbank contagion thresholds by 15.4%.");
  };

  // Command Action: Run custom shock simulation variables
  const handleRunSimulation = (conf: SimulationConfig) => {
    // Dynamic updates across matching institutions
    setInstitutions(prev => prev.map(inst => {
      if (inst.id === conf.patientZeroId) {
        return { ...inst, status: 'critical', healthScore: Math.max(5, Math.floor(inst.healthScore - conf.liquidityCrunch * 1.5)) };
      }
      // Proximity simulation links
      const isNeighbor = links.some(l => l.source === conf.patientZeroId && l.target === inst.id);
      if (isNeighbor && conf.includeSecondaryContagion) {
        return { ...inst, status: 'warning', healthScore: Math.max(15, Math.floor(inst.healthScore - conf.interestRateHike / 8)) };
      }
      return inst;
    }));

    // Log the simulation shock execution
    const nowStamp = new Date().toTimeString().split(' ')[0] + '.' + Math.floor(Math.random() * 100);
    const matchedPZ = institutions.find(i => i.id === conf.patientZeroId);
    
    const newEvt: RiskEvent = {
      timestamp: nowStamp,
      entityId: conf.patientZeroId.toUpperCase(),
      eventType: 'MARKET SHOCK TRIGGER',
      severity: 'CRITICAL',
      institution: matchedPZ?.name || 'Vanguard Sentinel',
      magnitude: `-${conf.equityDrawdown}% EQ`,
      statusString: 'CRITICAL'
    };

    setEvents(prev => [newEvt, ...prev]);
  };

  // Command Action: Initiate Full Protocol sequence simulation
  const handleInitiateProtocol = () => {
    setShowInterventionModal(true);
    setIsInterventionCompleted(false);
    setInterventionLogs([
      "CONNECTING TO GLOBAL CLEARING SWAP PORTAL...",
    ]);

    let step = 0;
    const logSteps = [
      "ESTABLISHING BASEL III COLLATERAL SAFEGUARDS WITH CENTRAL BANKS...",
      "INJECTING EMERGENCY TIER-1 CET1 CAPITAL EXPOSURE BUFFER ($150B)...",
      "REBALANCING COUNTERPARTY MUTUAL FUND CREDIT SWAP MATURITIES...",
      "DEPLOYING TARGETED TRADING HEDGES THROUGH VIX FUTURES CONTRACTS...",
      "SYNCHRONIZATION COMPLETED. MACRO CONTAGION RISK NEUTRALIZED."
    ];

    const loggerInterval = setInterval(() => {
      if (step < logSteps.length) {
        setInterventionLogs(prev => [...prev, logSteps[step]]);
        step++;
      } else {
        clearInterval(loggerInterval);
        setIsInterventionCompleted(true);
        // Reset SIFIs statuses back to stable
        setInstitutions(prev => prev.map(inst => ({ ...inst, status: 'stable', healthScore: 94.0 })));
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#061026] text-[#dae2fd] flex flex-col font-sans selection:bg-[#4edea3]/30">
      
      {/* 1. Global Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />

      {/* 2. Main Page Layout Grid (fixed height setup) */}
      <div className="flex-1 flex pt-16 h-[calc(100vh-40px)]">
        
        {/* Left Dashboard Navigation Rail */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onInitiateProtocol={handleInitiateProtocol} 
        />

        {/* Dynamic Content Frame */}
        <main className="flex-1 p-6 overflow-y-auto max-w-[1440px] mx-auto custom-scrollbar">
          {activeTab === 'dashboard' && (
            <DashboardView 
              institutions={institutions} 
              events={events} 
              onDeployHedge={handleDeployHedge} 
              onSelectInstitution={(inst) => {
                setSelectedInst(inst);
                setActiveTab('directory');
              }}
              entropy={entropy}
              overallScore={overallScore}
            />
          )}

          {activeTab === 'path' && (
            <DominoPathView 
              nodes={nodes} 
              links={links} 
              onSelectNode={(nodeId) => {
                const inst = institutions.find(i => i.id === nodeId);
                if (inst) {
                  setSelectedInst(inst);
                  setActiveTab('directory');
                }
              }}
              overallScore={overallScore}
            />
          )}

          {activeTab === 'directory' && (
            <DirectoryView 
              institutions={institutions} 
              selectedInst={selectedInst} 
              onSelectInstitution={setSelectedInst} 
              onCloseSidePanel={() => setSelectedInst(null)} 
            />
          )}

          {activeTab === 'stress-test' && (
            <StressTestView 
              institutions={institutions} 
              initialConfig={{
                patientZeroId: 'vsg-01',
                interestRateHike: 150,
                liquidityCrunch: 12,
                equityDrawdown: 30,
                includeSecondaryContagion: true,
                automatedRegulatoryResponse: true,
                contagionSpeed: 1.5,
                leverageRatioLimit: 15
              }} 
              onRunSimulation={handleRunSimulation} 
            />
          )}
        </main>

      </div>

      {/* 3. Global Status bar Footer */}
      <Footer />

      {/* 4. Interactive Protocol Intervention Modal */}
      {showInterventionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6 select-none">
          <div className="bg-[#131b2e] border border-[#ffb3ad] w-full max-w-lg rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[440px] animate-scale-up">
            
            <div className="bg-[#93000a]/20 border-b border-[#3c4a42]/30 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldX className="text-[#ffb3ad] w-5 h-5 animate-pulse" />
                <span className="font-sans font-black text-sm tracking-widest text-[#ffb1ab] uppercase">EMERGENCY PROTOCOL ACTIVE</span>
              </div>
              <span className="font-mono text-xs text-[#ffb3ad] animate-pulse">SIFI CONTAGION BLOCK</span>
            </div>

            <div className="p-6 flex-1 overflow-y-auto font-mono text-xs text-[#dae2fd]/90 space-y-3 bg-black/40 custom-scrollbar text-left">
              {interventionLogs.map((log, idx) => (
                <p key={idx} className="flex gap-2.5 items-start">
                  <span className="text-[#4edea3]">[{new Date().toLocaleTimeString()}]</span>
                  <span>{log}</span>
                </p>
              ))}
            </div>

            <div className="p-5 border-t border-[#3c4a42]/30 flex justify-between items-center bg-[#131b2e]/60">
              <span className="font-sans text-[10px] font-bold text-[#bbcabf] uppercase tracking-wider">
                {isInterventionCompleted ? "Surveillance complete" : "Recalibrating collateral swap routes..."}
              </span>
              
              {isInterventionCompleted ? (
                <button 
                  type="button"
                  onClick={() => setShowInterventionModal(false)}
                  className="bg-[#4edea3] text-[#003824] font-sans font-black text-[11px] tracking-widest px-6 py-2.5 rounded-lg hover:brightness-110 uppercase cursor-pointer"
                >
                  Confirm Stability
                </button>
              ) : (
                <div className="flex items-center gap-2 text-[#ffb3ad] font-mono text-xs">
                  <RefreshCw className="w-4.5 h-4.5 spin" />
                  <span>TRANSMITTING COMMANDS...</span>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
