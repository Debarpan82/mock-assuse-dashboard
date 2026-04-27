import React, { useState } from 'react';
import { DataRecord } from '../types';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Download, Table2 } from 'lucide-react';
import { exportTableToCSV } from '../utils/exportUtils';

interface Props {
  data: DataRecord[];
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
  allData: DataRecord[];
}

const PAGE_SIZES = [10, 25, 50, 100];

const fmt = (v: number | string, key: string): string => {
  if (typeof v !== 'number') return String(v);
  if (['noOfEstablishments','noOfWorkers','sampleCount'].includes(key)) return v.toLocaleString('en-IN');
  if (['emolumentPerHWEFormal','emolumentPerHWEInformal','gvaPerMarketEstablishment','gvaPerWorker'].includes(key)) return `Rs.${v.toLocaleString('en-IN')}`;
  if (['pctFemaleWorkers','pctMaleWorkers','pctHWE','pctProprietaryPartnership','pctUsingInternet','pctRegistered'].includes(key)) return `${v.toFixed(1)}%`;
  return String(v);
};

const COLS = [
  { key: 'state', label: 'State/UT', width: 'min-w-[120px]' },
  { key: 'quarter', label: 'Quarter', width: 'min-w-[60px]' },
  { key: 'sector', label: 'Sector', width: 'min-w-[70px]' },
  { key: 'activityCategory', label: 'Activity Category', width: 'min-w-[130px]' },
  { key: 'noOfEstablishments', label: 'No. of Estab.', width: 'min-w-[90px]' },
  { key: 'noOfWorkers', label: 'No. of Workers', width: 'min-w-[90px]' },
  { key: 'pctFemaleWorkers', label: '% Female', width: 'min-w-[70px]' },
  { key: 'pctHWE', label: '% HWE', width: 'min-w-[60px]' },
  { key: 'pctUsingInternet', label: '% Internet', width: 'min-w-[70px]' },
  { key: 'pctRegistered', label: '% Reg.', width: 'min-w-[60px]' },
  { key: 'emolumentPerHWEFormal', label: 'Emol. Formal', width: 'min-w-[90px]' },
  { key: 'emolumentPerHWEInformal', label: 'Emol. Informal', width: 'min-w-[100px]' },
  { key: 'gvaPerMarketEstablishment', label: 'GVA/Mkt Estab.', width: 'min-w-[110px]' },
  { key: 'gvaPerWorker', label: 'GVA/Worker', width: 'min-w-[90px]' },
  { key: 'sampleCount', label: 'Sample Count', width: 'min-w-[90px]' }
];

const DataTable: React.FC<Props> = ({ data, total, page, pageSize, onPageChange, onPageSizeChange, allData }) => {
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <Table2 size={13} className="text-gray-600" />
          <span className="text-xs font-semibold text-gray-700">Detailed Data Table</span>
          <span className="text-[10px] text-gray-400 ml-1">({total.toLocaleString('en-IN')} records)</span>
        </div>
        <button
          onClick={() => exportTableToCSV(allData, 'asuse_insights_data')}
          className="flex items-center gap-1.5 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white 
                     px-2.5 py-1.5 rounded-md font-medium transition-all duration-150 shadow-sm"
        >
          <Download size={11} />
          Export Full CSV ({allData.length.toLocaleString()} rows)
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-100">
        <table className="min-w-full text-[10px]">
          <thead>
            <tr className="bg-navy-900" style={{ background: '#0a1628' }}>
              {COLS.map(c => (
                <th key={c.key} className={`${c.width} px-2 py-2 text-left text-[9px] font-semibold text-blue-200 uppercase tracking-wider whitespace-nowrap border-r border-blue-900/40 last:border-r-0`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}
                className={`table-row-hover border-b border-gray-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
              >
                {COLS.map(c => (
                  <td key={c.key} className={`${c.width} px-2 py-1.5 whitespace-nowrap border-r border-gray-100 last:border-r-0 ${
                    c.key === 'state' ? 'font-medium text-gray-800' :
                    c.key === 'activityCategory' ? 'text-blue-700' :
                    ['noOfEstablishments','noOfWorkers'].includes(c.key) ? 'text-right font-mono font-semibold text-gray-700' :
                    ['emolumentPerHWEFormal','emolumentPerHWEInformal','gvaPerMarketEstablishment','gvaPerWorker'].includes(c.key) ? 'text-right font-mono text-emerald-700' :
                    ['pctFemaleWorkers','pctHWE','pctUsingInternet','pctRegistered'].includes(c.key) ? 'text-right font-mono text-indigo-600' :
                    'text-gray-600 text-center'
                  }`}>
                    {fmt(row[c.key as keyof DataRecord] as any, c.key)}
                  </td>
                ))}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={COLS.length} className="text-center py-8 text-gray-400 text-xs">
                  No data available for selected filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500">Rows per page:</span>
          <select
            className="text-[10px] border border-gray-200 rounded px-1 py-0.5 text-gray-700 bg-white"
            value={pageSize}
            onChange={e => { onPageSizeChange(Number(e.target.value)); onPageChange(1); }}
          >
            {PAGE_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-1">
          <span className="text-[10px] text-gray-500 mr-1">
            {((page - 1) * pageSize) + 1}–{Math.min(page * pageSize, total)} of {total.toLocaleString()}
          </span>
          <button onClick={() => onPageChange(1)} disabled={page === 1}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            <ChevronsLeft size={12} className="text-gray-600" />
          </button>
          <button onClick={() => onPageChange(page - 1)} disabled={page === 1}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            <ChevronLeft size={12} className="text-gray-600" />
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const start = Math.max(1, Math.min(page - 2, totalPages - 4));
            return start + i;
          }).map(p => (
            <button key={p} onClick={() => onPageChange(p)}
              className={`w-6 h-6 text-[10px] rounded font-medium transition-colors ${p === page ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'}`}>
              {p}
            </button>
          ))}
          <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            <ChevronRight size={12} className="text-gray-600" />
          </button>
          <button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            <ChevronsRight size={12} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex gap-4 mt-1.5 pt-1.5 border-t border-gray-100">
        <span className="text-[9px] text-gray-400">p.p – Percentage Point</span>
        <span className="text-[9px] text-gray-400">GVA – Gross Value Added</span>
        <span className="text-[9px] text-gray-400">HWE – Household Worker Equivalent</span>
      </div>
    </div>
  );
};

export default DataTable;
