import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { SectorCategoryData, INDICATORS } from '../types';
import { Layers } from 'lucide-react';

interface Props {
  data: SectorCategoryData[];
  indicator: string;
  onIndicatorChange: (v: string) => void;
}

const SHORT_CAT: Record<string, string> = {
  'Manufacturing': 'Manufacturing',
  'Trade': 'Trade',
  'Accommodation & Food': 'Acc. & Food',
  'Transport & Storage': 'Transport & Storage',
  'Information & Communication': 'Info & Comm',
  'Other Services': 'Other Services'
};

const SectorRuralUrbanChart: React.FC<Props> = ({ data, indicator, onIndicatorChange }) => {
  const isCurrency = ['emolumentPerHWEFormal','emolumentPerHWEInformal','gvaPerMarketEstablishment','gvaPerWorker'].includes(indicator);
  const isCount = ['noOfEstablishments','noOfWorkers'].includes(indicator);

  const fmt = (v: number) => {
    if (isCount) return v >= 1e7 ? `${(v/1e7).toFixed(2)}Cr` : v >= 1e5 ? `${(v/1e5).toFixed(2)}L` : `${(v/1000).toFixed(0)}K`;
    if (isCurrency) return `Rs.${(v/1000).toFixed(0)}K`;
    return `${v.toFixed(1)}%`;
  };

  const option = useMemo(() => {
    const cats = data.map(d => SHORT_CAT[d.category] || d.category);
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis', axisPointer: { type: 'shadow' },
        textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' }
      },
      legend: {
        data: ['Rural','Urban'], top: 0, left: 0,
        textStyle: { fontSize: 10 }, itemWidth: 12, itemHeight: 8
      },
      grid: { left: 12, right: 12, top: 28, bottom: 50 },
      xAxis: {
        type: 'category', data: cats,
        axisLabel: { fontSize: 9, rotate: 15, interval: 0, overflow: 'truncate', width: 90 },
        axisLine: { lineStyle: { color: '#e2e8f0' } }
      },
      yAxis: {
        type: 'value',
        axisLabel: { fontSize: 9, formatter: fmt },
        splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
      },
      series: [
        {
          name: 'Rural', type: 'bar', barGap: '5%', barMaxWidth: 32,
          data: data.map(d => d.rural),
          itemStyle: { color: '#16a34a', borderRadius: [3,3,0,0] },
          label: { show: true, position: 'top', fontSize: 8, fontWeight: '600', formatter: (p:any) => fmt(p.value), color: '#374151' }
        },
        {
          name: 'Urban', type: 'bar', barGap: '5%', barMaxWidth: 32,
          data: data.map(d => d.urban),
          itemStyle: { color: '#2563eb', borderRadius: [3,3,0,0] },
          label: { show: true, position: 'top', fontSize: 8, fontWeight: '600', formatter: (p:any) => fmt(p.value), color: '#374151' }
        }
      ]
    };
  }, [data, indicator]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
        <div className="flex items-center gap-1.5">
          <Layers size={13} className="text-green-600" />
          <span className="text-xs font-semibold text-gray-700">Sector wise (Rural vs Urban) – Activity Category wise</span>
        </div>
        <select
          className="text-[10px] border border-gray-200 rounded px-1.5 py-1 text-gray-600 bg-white"
          value={indicator} onChange={e => onIndicatorChange(e.target.value)}
        >
          {INDICATORS.map(ind => <option key={ind.value} value={ind.value}>{ind.label}</option>)}
        </select>
      </div>
      <ReactECharts option={option} style={{ height: 260 }} notMerge />
    </div>
  );
};

export default SectorRuralUrbanChart;
