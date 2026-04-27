import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { TrendPoint, INDICATORS } from '../types';
import { TrendingUp } from 'lucide-react';

interface Props {
  data: TrendPoint[];
  selectedIndicators: string[];
  onIndicatorChange: (v: string[]) => void;
}

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#16a34a', '#ea580c', '#0891b2', '#f59e0b', '#64748b'];

const TrendsChart: React.FC<Props> = ({ data, selectedIndicators, onIndicatorChange }) => {
  const quarters = data.map(d => d.quarter);

  const option = useMemo(() => {
    const isPct = (ind: string) => !['noOfEstablishments', 'noOfWorkers', 'emolumentPerHWEFormal', 'emolumentPerHWEInformal', 'gvaPerMarketEstablishment', 'gvaPerWorker'].includes(ind);
    const isCurrency = (ind: string) => ['emolumentPerHWEFormal', 'emolumentPerHWEInformal', 'gvaPerMarketEstablishment', 'gvaPerWorker'].includes(ind);
    const isCount = (ind: string) => ['noOfEstablishments', 'noOfWorkers'].includes(ind);

    const leftInds = selectedIndicators.filter(i => isCount(i));
    const rightInds = selectedIndicators.filter(i => !isCount(i));

    const series = selectedIndicators.map((ind, idx) => {
      const indLabel = INDICATORS.find(i => i.value === ind)?.label || ind;
      const isRight = !isCount(ind);
      return {
        name: indLabel,
        type: 'line',
        yAxisIndex: isRight ? 1 : 0,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        data: data.map(d => d[ind as keyof TrendPoint]),
        lineStyle: { width: 2, color: COLORS[idx % COLORS.length] },
        itemStyle: { color: COLORS[idx % COLORS.length] },
        areaStyle: selectedIndicators.length === 1 ? {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [{ offset: 0, color: COLORS[0] + '20' }, { offset: 1, color: COLORS[0] + '00' }] }
        } : undefined
      };
    });

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        textStyle: { fontSize: 11, fontFamily: 'IBM Plex Sans' }
      },
      legend: {
        data: selectedIndicators.map(ind => INDICATORS.find(i => i.value === ind)?.label || ind),
        top: 0, left: 0, textStyle: { fontSize: 10 }, itemWidth: 12, itemHeight: 8
      },
      grid: { left: 48, right: rightInds.length ? 60 : 12, top: 40, bottom: 28 },
      xAxis: {
        type: 'category', data: quarters, boundaryGap: false,
        axisLabel: { fontSize: 10, rotate: quarters.length > 6 ? 30 : 0 },
        axisLine: { lineStyle: { color: '#e2e8f0' } }
      },
      yAxis: [
        {
          type: 'value', name: leftInds.length ? 'Count' : '',
          nameTextStyle: { fontSize: 10 },
          axisLabel: {
            fontSize: 9,
            formatter: (v: number) => v >= 1e7 ? `${(v/1e7).toFixed(1)}Cr` : v >= 1e5 ? `${(v/1e5).toFixed(1)}L` : v >= 1000 ? `${(v/1000).toFixed(0)}K` : String(v)
          },
          splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
        },
        {
          type: 'value', name: rightInds.length ? (isCurrency(rightInds[0]) ? '₹' : '%') : '',
          nameTextStyle: { fontSize: 10 },
          axisLabel: {
            fontSize: 9,
            formatter: (v: number) => isCurrency(rightInds[0] || '') ? `₹${(v/1000).toFixed(0)}K` : `${v}%`
          },
          splitLine: { show: false }
        }
      ],
      series
    };
  }, [data, selectedIndicators, quarters]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card flex flex-col gap-2">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5">
          <TrendingUp size={14} className="text-blue-600" />
          <span className="text-xs font-semibold text-gray-700">Trends Over Time (All India)</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <label className="text-[10px] text-gray-400 uppercase font-semibold">Select Indicator</label>
          <select
            multiple
            className="text-xs border border-gray-200 rounded-md px-2 py-1 text-gray-700 bg-white min-w-[160px] max-h-[80px]"
            value={selectedIndicators}
            onChange={e => {
              const opts = Array.from(e.target.selectedOptions).map(o => o.value);
              if (opts.length) onIndicatorChange(opts);
            }}
          >
            {INDICATORS.map(ind => (
              <option key={ind.value} value={ind.value}>{ind.label}</option>
            ))}
          </select>
        </div>
      </div>
      <ReactECharts option={option} style={{ height: 220 }} notMerge />
    </div>
  );
};

export default TrendsChart;
