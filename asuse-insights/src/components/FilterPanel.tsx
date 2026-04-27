import React from 'react';
import { FilterState, YEARS, QUARTERS, SECTORS, STATES, ACTIVITY_CATEGORIES } from '../types';
import { Filter, RotateCcw } from 'lucide-react';

interface Props {
  filters: FilterState;
  onChange: (f: FilterState) => void;
}

const selectClass = `
  bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-md
  px-2 py-1.5 pr-7 shadow-sm hover:border-blue-400 focus:border-blue-500 
  focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer
  transition-all duration-150 min-w-[90px]
`;

const SelectField: React.FC<{
  label: string; value: string; options: string[];
  onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div className="flex flex-col gap-0.5">
    <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-0.5">{label}</label>
    <select className={selectClass} value={value} onChange={e => onChange(e.target.value)}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const FilterPanel: React.FC<Props> = ({ filters, onChange }) => {
  const reset = () => onChange({
    year: '2023', quarter: 'Q4', sector: 'Combined',
    stateUT: 'All India', activityCategory: 'All Activities',
    indicator: 'noOfEstablishments'
  });

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-3 flex-wrap shadow-sm">
      <div className="flex items-center gap-1.5 text-blue-700 mr-1">
        <Filter size={14} />
        <span className="text-xs font-semibold uppercase tracking-wider">Filters</span>
      </div>

      <SelectField label="Year" value={filters.year}
        options={YEARS} onChange={v => onChange({ ...filters, year: v })} />
      <SelectField label="Quarter" value={filters.quarter}
        options={QUARTERS} onChange={v => onChange({ ...filters, quarter: v })} />
      <SelectField label="Sector" value={filters.sector}
        options={SECTORS} onChange={v => onChange({ ...filters, sector: v })} />
      <div className="flex flex-col gap-0.5">
        <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-0.5">State / UT</label>
        <select
          className={`${selectClass} min-w-[140px]`}
          value={filters.stateUT}
          onChange={e => onChange({ ...filters, stateUT: e.target.value })}
        >
          {STATES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-0.5">
        <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider px-0.5">Activity Category</label>
        <select
          className={`${selectClass} min-w-[150px]`}
          value={filters.activityCategory}
          onChange={e => onChange({ ...filters, activityCategory: e.target.value })}
        >
          {ACTIVITY_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="text-[10px] text-gray-400 italic hidden md:block">
          *Click on any visual to apply filter
        </span>
        <button
          onClick={reset}
          className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 hover:bg-gray-200 
                     border border-gray-200 px-2.5 py-1.5 rounded-md transition-all duration-150 font-medium"
        >
          <RotateCcw size={11} />
          Reset
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
