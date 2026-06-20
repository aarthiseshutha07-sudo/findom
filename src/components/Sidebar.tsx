import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  ShieldAlert, 
  FileText, 
  HelpCircle, 
  Database,
  Play,
  Flame
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onInitiateProtocol: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onInitiateProtocol }: SidebarProps) {
  return (
    <aside className="h-full w-64 bg-[#171f33] border-r border-[#3c4a42]/20 flex flex-col py-6 sticky top-16 select-none shrink-0 lg:flex hidden">
      
      {/* Upper Status Title Group */}
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_#3B82F6]" />
          <div>
            <div className="font-sans text-sm font-black text-white tracking-[#0.15em] uppercase">MISSION CONTROL</div>
            <div className="text-[10px] font-mono text-gray-500">Global Risk Matrix v4.2</div>
          </div>
        </div>
      </div>

      {/* Main Navigation Stack */}
      <nav className="flex-1 px-4 space-y-1">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
            activeTab === 'dashboard' 
              ? 'bg-blue-500/10 text-blue-500 border-l-4 border-blue-500' 
              : 'text-gray-400 opacity-80 hover:bg-white/5 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          <span>Risk Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('path')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
            activeTab === 'path' 
              ? 'bg-blue-500/10 text-blue-500 border-l-4 border-blue-500' 
              : 'text-gray-400 opacity-80 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Share2 className="w-4 h-4 shrink-0" />
          <span>Domino Path</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('directory')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
            activeTab === 'directory' 
              ? 'bg-blue-500/10 text-blue-500 border-l-4 border-blue-500' 
              : 'text-gray-400 opacity-80 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Database className="w-4 h-4 shrink-0" />
          <span>Institution Directory</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('stress-test')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-[11px] font-bold tracking-widest uppercase transition-all ${
            activeTab === 'stress-test' 
              ? 'bg-blue-500/10 text-blue-500 border-l-4 border-blue-500' 
              : 'text-gray-400 opacity-80 hover:bg-white/5 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Stress Test Simulator</span>
        </button>
      </nav>

      {/* Immediate Protocol Activations */}
      <div className="px-4 mt-auto pt-6 border-t border-[#232326]">
        <button
          type="button"
          onClick={onInitiateProtocol}
          className="w-full bg-blue-500 hover:bg-blue-600 text-black font-sans font-extrabold text-[11px] tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 duration-100 uppercase cursor-pointer"
        >
          <Flame className="w-4 h-4" />
          <span>Initiate Protocol</span>
        </button>

        <div className="mt-6 flex justify-between px-2 text-[#bbcabf] opacity-50">
          <div className="flex gap-4">
            <HelpCircle className="w-4 h-4 cursor-pointer hover:text-white" title="Get Support" />
            <FileText className="w-4 h-4 cursor-pointer hover:text-white" title="Logs Desk" />
          </div>
          <span className="font-mono text-[10px]">v.4.2.0</span>
        </div>
      </div>

    </aside>
  );
}
