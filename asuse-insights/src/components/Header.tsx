import React, { useState } from 'react';
import { BarChart3, Download, Image, FileText, ChevronDown } from 'lucide-react';
import { exportAsImage, exportAsPDF } from '../utils/exportUtils';

const Header: React.FC<{ dataAsOn: string }> = ({ dataAsOn }) => {
  const [exporting, setExporting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleExport = async (type: 'image' | 'pdf') => {
    setExporting(true);
    setShowMenu(false);
    try {
      if (type === 'image') await exportAsImage('dashboard-root', 'ASUSE_Insights_Dashboard');
      else await exportAsPDF('dashboard-root', 'ASUSE_Insights_Dashboard');
    } finally {
      setExporting(false);
    }
  };

  return (
    <header className="text-white px-4 py-2.5 flex items-center justify-between flex-wrap gap-2"
      style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0f2044 60%, #1a3460 100%)' }}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500/20 rounded-lg border border-blue-400/30 flex items-center justify-center flex-shrink-0">
          <BarChart3 size={16} className="text-blue-400" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white leading-tight">
            ASUSE INSIGHTS DASHBOARD
          </h1>
          <p className="text-[10px] text-blue-300/80 font-medium">
            State/UT wise & Broad Activity Category wise Insights
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-blue-900/40 border border-blue-700/40 rounded-lg px-2.5 py-1">
          <span className="text-[10px] text-blue-300">Data as on:</span>
          <span className="text-xs font-bold text-white">{dataAsOn}</span>
          <span className="live-dot w-1.5 h-1.5 bg-emerald-400 rounded-full ml-1"></span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            disabled={exporting}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 
                       text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-blue-500 
                       transition-all duration-150 shadow-sm"
          >
            {exporting ? (
              <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Download size={12} />
            )}
            Export
            <ChevronDown size={10} className={`transition-transform ${showMenu ? 'rotate-180' : ''}`} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 z-50 min-w-[160px] overflow-hidden">
              <button
                onClick={() => handleExport('image')}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 transition-colors"
              >
                <Image size={12} className="text-blue-600" />
                Export as PNG Image
              </button>
              <button
                onClick={() => handleExport('pdf')}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 transition-colors"
              >
                <FileText size={12} className="text-red-600" />
                Export as PDF
              </button>
            </div>
          )}
        </div>

        {showMenu && (
          <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
        )}
      </div>
    </header>
  );
};

export default Header;
