import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0b1326] border-t border-[#3c4a42]/30 h-10 w-full select-none shrink-0">
      <div className="flex items-center justify-between px-6 h-full text-[10px] font-mono text-[#bbcabf] max-w-[1440px] mx-auto">
        
        {/* Left indicators */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4edea3] animate-pulse" />
            <span className="uppercase font-semibold tracking-wider text-[#4edea3]">SYSTEM ONLINE</span>
          </div>
          <span className="sm:block hidden text-slate-500">•</span>
          <span className="sm:inline hidden uppercase">LATENCY: 12ms</span>
          <span className="sm:block hidden text-slate-500">•</span>
          <span className="sm:inline hidden uppercase">COLLATERAL LOAD: 22%</span>
        </div>

        {/* Right tags */}
        <div className="flex items-center gap-6">
          <span className="md:inline hidden uppercase bg-[#4edea3]/5 border border-[#4edea3]/20 px-2 py-0.5 rounded">SESSION: FX-992-ALPHA</span>
          <span className="md:block hidden text-slate-500">•</span>
          <span className="sm:inline hidden uppercase">ENCRYPTED PROTOCOL AES-256</span>
          <span>© 2024 FINANCIAL DOMINO</span>
        </div>

      </div>
    </footer>
  );
}
