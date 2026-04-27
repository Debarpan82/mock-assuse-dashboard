import React, { useEffect, useState } from 'react';
import { KPIData } from '../types';
import {
  Building2, Users, UserCheck, Cpu, Wifi, ShieldCheck,
  Banknote, TrendingUp, BarChart3, DollarSign, LucideProps
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Props { data: KPIData; }

function useCountUp(target: number, duration = 800): number {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.round(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return val;
}

function formatVal(val: number, fmt: string): string {
  if (fmt === 'num') {
    if (val >= 10000000) return `${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `${(val / 100000).toFixed(2)} L`;
    return val.toLocaleString('en-IN');
  }
  if (fmt === 'pct') return `${val.toFixed(1)}%`;
  if (fmt === 'inr') return `Rs. ${val.toLocaleString('en-IN')}`;
  return String(val);
}

interface CardConfig {
  label: string;
  key: keyof KPIData;
  changeKey: keyof KPIData['changes'];
  fmt: string;
  Icon: LucideIcon;
  bg: string;
  iconBg: string;
}

const CARDS: CardConfig[] = [
  { label: 'No. of Establishments', key: 'noOfEstablishments', changeKey: 'noOfEstablishments', fmt: 'num', Icon: Building2, bg: 'from-blue-50 to-blue-100/50', iconBg: 'bg-blue-600' },
  { label: 'No. of Workers', key: 'noOfWorkers', changeKey: 'noOfWorkers', fmt: 'num', Icon: Users, bg: 'from-purple-50 to-purple-100/50', iconBg: 'bg-purple-600' },
  { label: '% Female Workers', key: 'pctFemaleWorkers', changeKey: 'pctFemaleWorkers', fmt: 'pct', Icon: UserCheck, bg: 'from-pink-50 to-pink-100/50', iconBg: 'bg-pink-500' },
  { label: '% HWE', key: 'pctHWE', changeKey: 'pctHWE', fmt: 'pct', Icon: Cpu, bg: 'from-orange-50 to-orange-100/50', iconBg: 'bg-orange-500' },
  { label: '% Using Internet', key: 'pctUsingInternet', changeKey: 'pctUsingInternet', fmt: 'pct', Icon: Wifi, bg: 'from-teal-50 to-teal-100/50', iconBg: 'bg-teal-600' },
  { label: '% Registered Establishments', key: 'pctRegistered', changeKey: 'pctRegistered', fmt: 'pct', Icon: ShieldCheck, bg: 'from-slate-50 to-slate-100/50', iconBg: 'bg-slate-600' },
  { label: 'Emolument per HWE (Formal)', key: 'emolumentPerHWEFormal', changeKey: 'emolumentPerHWEFormal', fmt: 'inr', Icon: Banknote, bg: 'from-emerald-50 to-emerald-100/50', iconBg: 'bg-emerald-600' },
  { label: 'Emolument per HWE (Informal)', key: 'emolumentPerHWEInformal', changeKey: 'emolumentPerHWEInformal', fmt: 'inr', Icon: DollarSign, bg: 'from-amber-50 to-amber-100/50', iconBg: 'bg-amber-600' },
  { label: 'GVA per Market Establishment', key: 'gvaPerMarketEstablishment', changeKey: 'gvaPerMarketEstablishment', fmt: 'inr', Icon: BarChart3, bg: 'from-cyan-50 to-cyan-100/50', iconBg: 'bg-cyan-600' },
  { label: 'GVA per Worker', key: 'gvaPerWorker', changeKey: 'gvaPerWorker', fmt: 'inr', Icon: TrendingUp, bg: 'from-indigo-50 to-indigo-100/50', iconBg: 'bg-indigo-600' }
];

const KPICard: React.FC<{ card: CardConfig; value: number; change: number }> = ({ card, value, change }) => {
  const animated = useCountUp(value);
  const { Icon } = card;
  const isPctChange = ['pctFemaleWorkers','pctHWE','pctUsingInternet','pctRegistered'].includes(card.key as string);
  const isPos = change >= 0;
  const changeLabel = isPctChange
    ? `${change > 0 ? '+' : ''}${change.toFixed(1)} p.p`
    : `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;

  return (
    <div className={`bg-gradient-to-br ${card.bg} rounded-xl border border-white/80 shadow-sm p-3 flex flex-col gap-1.5 
                     hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 chart-card min-w-0`}>
      <div className="flex items-start justify-between gap-1">
        <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider leading-tight">
          {card.label}
        </span>
        <div className={`${card.iconBg} rounded-lg p-1.5 flex-shrink-0 shadow-sm`}>
          <Icon size={13} color="white" />
        </div>
      </div>
      <div className="kpi-value text-base font-bold text-gray-800 leading-none font-mono tracking-tight">
        {formatVal(animated, card.fmt)}
      </div>
      <div className={`flex items-center gap-1 text-[10px] font-medium ${isPos ? 'text-emerald-600' : 'text-red-500'}`}>
        <span>{isPos ? '▲' : '▼'} {changeLabel}</span>
        <span className="text-gray-400 font-normal">vs prev period</span>
      </div>
    </div>
  );
};

const KPICards: React.FC<Props> = ({ data }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-10 gap-2 px-3 py-2">
    {CARDS.map(card => (
      <KPICard
        key={String(card.key)}
        card={card}
        value={data[card.key] as number}
        change={data.changes[card.changeKey]}
      />
    ))}
  </div>
);

export default KPICards;
