import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { INDICATORS } from '../types';
import { BarChart2 } from 'lucide-react';

interface Props {
  data: { state: string; rural: number; urban: number }[];
  indicator: string;
  onIndicatorChange: (v: string) => void;
}

const StateComparisonChart: React.FC<Props> = ({ data, indicator, onIndicatorChange }) => {
  const isCurrency = ['emolumentPerHWEFormal', 'emolumentPerHWEInformal', 'gvaPerMarketEstablishment', 'gvaPerWorker'].includes(indicator);
  const isCount = ['noOfEstablishments', 'noOfWorkers'].includes(indicator);

  const fmt = (v: number) => {
    if (isCount) return v >= 1e7 ? `${(v/1e7).toFixed(1)}Cr` : v >= 1e5 ? `${(v/1e5).toFixed(1)}L` : `${(v/1e3).toFixed(0)}K`;
    if (isCurrency) return `₹${(v/1000).toFixed(0)}K`;
    return `${v.toFixed(1)}%`;
  };

  const option = useMemo(() => ({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' },
      formatter: (params: any[]) => {
        const rows = params.map((p: any) => `<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${p.color};margin-right:4px"></span>${p.seriesName}: <b>${fmt(p.value)}</b>`).join('<br/>');
        return `<b>${params[0]?.name}</b><br/>${rows}`;
      }
    },
    legend: {
      data: ['Rural', 'Urban'], top: 0, left: 0,
      textStyle: { fontSize: 10 }, itemWidth: 12, itemHeight: 8
    },
    grid: { left: 80, right: 12, top: 28, bottom: 8 },
    xAxis: {
      type: 'value',
      axisLabel: { fontSize: 9, formatter: fmt },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: [...data].reverse().map(d => d.state),
      axisLabel: { fontSize: 9, width: 75, overflow: 'truncate' }
    },
    series: [
      {
        name: 'Rural', type: 'bar', barGap: '10%', barMaxWidth: 14,
        data: [...data].reverse().map(d => d.rural),
        itemStyle: { color: '#16a34a', borderRadius: [0, 2, 2, 0] },
        label: {
          show: true, position: 'insideLeft', fontSize: 8,
          formatter: (p: any) => fmt(p.value), color: 'rgba(255,255,255,0.9)'
        }
      },
      {
        name: 'Urban', type: 'bar', barGap: '10%', barMaxWidth: 14,
        data: [...data].reverse().map(d => d.urban),
        itemStyle: { color: '#2563eb', borderRadius: [0, 2, 2, 0] },
        label: {
          show: true, position: 'insideLeft', fontSize: 8,
          formatter: (p: any) => fmt(p.value), color: 'rgba(255,255,255,0.9)'
        }
      }
    ]
  }), [data, indicator]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
        <div className="flex items-center gap-1.5">
          <BarChart2 size={13} className="text-blue-600" />
          <span className="text-xs font-semibold text-gray-700">State / UT wise Comparison</span>
        </div>
        <select
          className="text-[10px] border border-gray-200 rounded px-1.5 py-1 text-gray-600 bg-white"
          value={indicator}
          onChange={e => onIndicatorChange(e.target.value)}
        >
          {INDICATORS.map(ind => <option key={ind.value} value={ind.value}>{ind.label}</option>)}
        </select>
      </div>
      <ReactECharts option={option} style={{ height: 260 }} notMerge />
    </div>
  );
};

export default StateComparisonChart;
