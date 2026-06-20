import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ArrowRight, 
  SlidersHorizontal, 
  TrendingUp,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { Institution, SimulationLink, SimulationNode } from '../types';

interface DominoPathViewProps {
  nodes: SimulationNode[];
  links: SimulationLink[];
  onSelectNode: (nodeId: string) => void;
  overallScore: number;
}

export default function DominoPathView({ nodes, links, onSelectNode, overallScore }: DominoPathViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [contagionSpeed, setContagionSpeed] = useState(60);
  const [leverageRatio, setLeverageRatio] = useState(45);
  const [simulationNodes, setSimulationNodes] = useState<SimulationNode[]>(nodes);
  const [activeAlert, setActiveAlert] = useState<string | null>("Liquidity Drain Detected at Derivative Hub X");

  // Keep internal coordinates slightly moving to simulate floating life
  useEffect(() => {
    let animFrame: number;
    let localNodes = [...nodes];

    const updateMotion = () => {
      localNodes = localNodes.map(node => {
        // Slow float
        let vx = node.vx;
        let vy = node.vy;
        
        let x = node.x + vx;
        let y = node.y + vy;

        // Boundary checks in 700x450 sandbox
        if (x < 40 || x > 660) vx = -vx;
        if (y < 40 || y > 410) vy = -vy;

        return {
          ...node,
          x,
          y,
          vx,
          vy
        };
      });

      setSimulationNodes(localNodes);
      animFrame = requestAnimationFrame(updateMotion);
    };

    updateMotion();
    return () => cancelAnimationFrame(animFrame);
  }, [nodes]);

  // Handle Play simulation logic: randomly propagate warnings to stable linked nodes
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Find critical nodes
      setSimulationNodes(prev => {
        const next = [...prev];
        const criticalNodeIds = next.filter(n => n.status === 'critical').map(n => n.id);
        const warningNodeIds = next.filter(n => n.status === 'warning').map(n => n.id);

        // Find linked nodes in links
        links.forEach(link => {
          const isSourceCritical = criticalNodeIds.includes(link.source as string);
          const isTargetCritical = criticalNodeIds.includes(link.target as string);

          if (isSourceCritical && Math.random() < 0.15) {
            const targetNode = next.find(n => n.id === link.target);
            if (targetNode && targetNode.status !== 'critical') {
              targetNode.status = 'critical';
              targetNode.health = Math.max(10, Math.floor(targetNode.health - 40));
            }
          }
          if (isTargetCritical && Math.random() < 0.15) {
            const sourceNode = next.find(n => n.id === link.source);
            if (sourceNode && sourceNode.status !== 'critical') {
              sourceNode.status = 'warning';
              sourceNode.health = Math.max(20, Math.floor(sourceNode.health - 25));
            }
          }
        });

        // Trigger alert text
        const newlyFailing = next.find(n => n.status === 'critical' && !criticalNodeIds.includes(n.id));
        if (newlyFailing) {
          setActiveAlert(`Default contagion propagated: ${newlyFailing.name} breaches critical limit.`);
        }

        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPlaying, links]);

  // Reset simulation states
  const handleReset = () => {
    setIsPlaying(false);
    setSimulationNodes(nodes.map(n => ({
      ...n,
      status: n.id === 'ca-04' || n.id === 'vsg-01' ? 'critical' : n.id === 'db-03' || n.id === 'apex-06' ? 'warning' : 'stable',
      health: n.id === 'ca-04' ? 4 : n.id === 'vsg-01' ? 24 : n.id === 'db-03' ? 64 : n.id === 'apex-06' ? 60 : 100
    })));
    setActiveAlert("Simulation parameters successfully recalibrated to stable baseline.");
  };

  return (
    <div className="relative h-[calc(100vh-140px)] w-full flex flex-col justify-between overflow-hidden rounded-xl border border-[#3c4a42]/30 bg-[#060e20]">
      
      {/* Background Micro Dot Grid */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(#4edea3 1px, transparent 1.5px)',
          backgroundSize: '24px 24px'
        }} 
      />

      {/* Top Overlay metrics block */}
      <div className="absolute top-4 left-4 right-4 z-20 flex sm:flex-row flex-col justify-between gap-4 pointer-events-none">
        
        {/* System Liquidity */}
        <div className="bg-[#131b2e]/80 border-l-4 border-l-[#4edea3] border-[#3c4a42]/30 p-4 rounded-xl flex flex-col gap-1 pointer-events-auto backdrop-blur-md">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">SYSTEM LIQUIDITY</span>
          <div className="flex items-end gap-2">
            <span className="font-mono text-xl font-black text-[#4edea3]">$14.22T</span>
            <span className="text-[#4edea3] font-mono text-xs mb-0.5">▲ 0.4%</span>
          </div>
        </div>

        {/* Cascade Entropy */}
        <div className="bg-[#131b2e]/80 border-l-4 border-l-[#ffb3ad] border-[#3c4a42]/30 p-4 rounded-xl flex flex-col gap-1 pointer-events-auto backdrop-blur-md">
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf] uppercase">Cascade Entropy</span>
          <div className="flex items-end gap-3">
            <span className="font-mono text-xl font-black text-[#ffb3ad]">
              {(0.024 + (simulationNodes.filter(n => n.status === 'critical').length * 0.08)).toFixed(3)}
            </span>
            <div className="w-24 h-5 flex items-center">
              <div className="w-full h-1.5 bg-[#2d3449] rounded-full overflow-hidden">
                <div 
                  className="bg-[#ffb3ad] h-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, Math.floor((simulationNodes.filter(n => n.status === 'critical').length / simulationNodes.length) * 100))}%` }} 
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SVG Canvas Area */}
      <div className="flex-1 flex items-center justify-center relative cursor-crosshair">
        <svg className="w-full h-full max-h-[480px] min-h-[300px]" viewBox="0 0 700 450">
          
          {/* Defs/Gradients */}
          <defs>
            <radialGradient id="bloomGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffb3ad" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffb3ad" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Links Group */}
          <g>
            {links.map((link, idx) => {
              const srcNode = simulationNodes.find(n => n.id === link.source);
              const tgtNode = simulationNodes.find(n => n.id === link.target);

              if (!srcNode || !tgtNode) return null;

              const isPrimaryAffected = srcNode.status === 'critical' || tgtNode.status === 'critical';

              return (
                <line
                  key={idx}
                  x1={srcNode.x}
                  y1={srcNode.y}
                  x2={tgtNode.x}
                  y2={tgtNode.y}
                  stroke={isPrimaryAffected ? '#ffb3ad' : '#3c4a42'}
                  strokeWidth={isPrimaryAffected ? 2.5 : 1.5}
                  strokeOpacity={isPrimaryAffected ? 0.7 : 0.4}
                  strokeDasharray={isPlaying ? "10 5" : undefined}
                  style={{
                    animation: isPlaying ? 'dash 15s linear infinite' : undefined
                  }}
                  className="transition-all duration-300"
                />
              );
            })}
          </g>

          {/* Nodes Group */}
          <g>
            {simulationNodes.map((node) => {
              const color = node.status === 'critical' 
                ? '#ffb3ad' 
                : node.status === 'warning' 
                  ? '#ffb95f' 
                  : '#4edea3';

              return (
                <g 
                  key={node.id} 
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer transition-transform duration-300 hover:scale-110"
                  onClick={() => onSelectNode(node.id)}
                >
                  {/* Outer Pulsing Glow */}
                  {node.status === 'critical' && (
                    <circle 
                      r={node.radius + 12} 
                      fill="url(#bloomGlow)" 
                      className="animate-ping" 
                      style={{ animationDuration: '3s' }}
                    />
                  )}
                  
                  {/* Outer Border Stroke Circle */}
                  <circle 
                    r={node.radius} 
                    fill="#0b1326" 
                    stroke={color} 
                    strokeWidth={node.status === 'critical' ? 2.5 : 1.5}
                    style={{
                      filter: node.status === 'critical' ? 'drop-shadow(0 0 6px rgba(255,179,173,0.6))' : undefined
                    }}
                  />

                  {/* Percentage score label */}
                  <text 
                    fill={color} 
                    fontFamily="JetBrains Mono" 
                    fontSize={node.radius > 25 ? "11" : "9"} 
                    fontWeight="bold" 
                    textAnchor="middle" 
                    y="4"
                  >
                    {node.health}%
                  </text>

                  {/* Label below node */}
                  <text 
                    fill="#dae2fd" 
                    fontFamily="Inter" 
                    fontSize="9" 
                    textAnchor="middle" 
                    y={node.radius + 14}
                    opacity="0.8"
                  >
                    {node.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </g>

        </svg>
      </div>

      {/* Floating Active Alerts Banner */}
      {activeAlert && (
        <div className="absolute top-[84px] left-4 max-w-sm bg-[#131b2e]/90 border-l-4 border-l-[#ffb3ad] border-[#3c4a42]/30 p-2.5 rounded-lg flex items-center justify-between pointer-events-auto backdrop-blur-md">
          <p className="text-[10px] font-mono text-[#ffb1ab] leading-snug">{activeAlert}</p>
          <button 
            onClick={() => setActiveAlert(null)}
            className="text-[9px] font-sans font-bold text-[#bbcabf] hover:text-white uppercase ml-3 focus:outline-none"
          >
            DISMISS
          </button>
        </div>
      )}

      {/* Legend Block (Bottom Left overlay) */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-auto">
        <div className="bg-[#131b2e]/80 border border-[#3c4a42]/30 p-3 rounded-xl flex flex-col gap-2 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4edea3]" />
            <span className="font-mono text-[9px] font-bold text-white uppercase tracking-wider">STABLE (L &gt; 80%)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffb95f]" />
            <span className="font-mono text-[9px] font-bold text-white uppercase tracking-wider">VOLATILE (L 40-80%)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffb3ad] animate-pulse" />
            <span className="font-mono text-[9px] font-bold text-[#ffb3ad] uppercase tracking-wider">INSOLVENCY (L &lt; 40%)</span>
          </div>
        </div>
      </div>

      {/* Controls panel (Bottom Right Overlay) */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Play control capsules */}
        <div className="bg-[#131b2e]/90 border border-[#3c4a42]/30 px-3 py-2 rounded-full flex items-center gap-3 backdrop-blur-md">
          <button 
            type="button"
            onClick={handleReset}
            className="p-2 cursor-pointer hover:bg-[#2d3449]/40 rounded-full text-white transition-all hover:text-[#4edea3]"
            title="Reset Cascades"
          >
            <RotateCcw className="w-4.5 h-4.5" />
          </button>

          <button 
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-3.5 rounded-full transition-all flex items-center justify-center cursor-pointer shadow-lg ${
              isPlaying 
                ? 'bg-[#ffb3ad] text-[#003824] shadow-[0_0_12px_rgba(255,179,173,0.3)]' 
                : 'bg-[#4edea3] text-[#003824] shadow-[0_0_12px_rgba(78,222,163,0.3)]'
            }`}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
          </button>

          <button 
            type="button"
            onClick={() => {
              setSimulationNodes(prev => prev.map(n => n.status === 'warning' ? { ...n, status: 'critical', health: Math.floor(n.health / 2) } : n));
              setActiveAlert("Manual propagation trigger stepped forward.");
            }}
            className="p-2 cursor-pointer hover:bg-[#2d3449]/40 rounded-full text-white transition-all hover:text-[#4edea3]"
            title="Step simulation forward"
          >
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Live Params slider panel */}
        <div className="bg-[#131b2e]/90 border-b-4 border-b-[#4edea3] border-[#3c4a42]/30 p-4 rounded-xl w-64 backdrop-blur-md select-none">
          <div className="flex justify-between items-center mb-3">
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#bbcabf]">SIMULATION PARAMS</span>
            <SlidersHorizontal className="text-[#bbcabf] w-3.5 h-3.5" />
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1 text-[9px] font-mono">
                <span className="text-[#bbcabf]">CONTAGION SPEED</span>
                <span className="text-white">{(contagionSpeed / 20).toFixed(1)}x</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={contagionSpeed}
                onChange={(e) => setContagionSpeed(Number(e.target.value))}
                className="w-full h-1 bg-[#2d3449] rounded-lg appearance-none cursor-pointer accent-[#4edea3]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1 text-[9px] font-mono">
                <span className="text-[#bbcabf]">LEVERAGE RATIO</span>
                <span className="text-white">{(leverageRatio / 3).toFixed(1)}:1</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="90" 
                value={leverageRatio}
                onChange={(e) => setLeverageRatio(Number(e.target.value))}
                className="w-full h-1 bg-[#2d3449] rounded-lg appearance-none cursor-pointer accent-[#ffb95f]"
              />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
