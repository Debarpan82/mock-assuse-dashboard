import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { EconomicData } from '../types';
import { Activity } from 'lucide-react';

interface Props { data: EconomicData[]; }

const SHORT: Record<string,string> = {
  'Manufacturing':'Manufacturing','Trade':'Trade',
  'Accommodation & Food':'Acc. & Food','Transport & Storage':'Transport',
  'Information & Communication':'Info & Comm','Other Services':'Other Services'
};

const EconomicIndicatorsChart: React.FC<Props> = ({ data }) => {
  const option = useMemo(() => {
    const cats = data.map(d => SHORT[d.category] || d.category);
    const maxBar = Math.max(...data.flatMap(d => [d.emolumentFormal, d.emolumentInformal]));
    const maxLine = Math.max(...data.flatMap(d => [d.gvaPerMarket, d.gvaPerWorker]));

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis', axisPointer: { type: 'cross' },
        textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' },
        formatter: (params: any[]) => {
          const rows = params.map((p: any) =>
            `<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${p.color};margin-right:4px"></span>${p.seriesName}: <b>Rs.${p.value?.toLocaleString('en-IN')}</b>`
          ).join('<br/>');
          return `<b>${params[0]?.name}</b><br/>${rows}`;
        }
      },
      legend: {
        data: ['Emolument per HWE (Formal)','Emolument per HWE (Informal)','GVA per Market Estab.','GVA per Worker'],
        bottom: 0, textStyle: { fontSize: 9 }, itemWidth: 12, itemHeight: 8
      },
      grid: { left: 60, right: 60, top: 16, bottom: 48 },
      xAxis: {
        type: 'category', data: cats,
        axisLabel: { fontSize: 9, rotate: 10, overflow: 'truncate', width: 80 },
        axisLine: { lineStyle: { color: '#e2e8f0' } }
      },
      yAxis: [
        {
          type: 'value', name: 'Emolument (Rs.)',
          nameTextStyle: { fontSize: 9 },
          max: Math.ceil(maxBar * 1.2 / 5000) * 5000,
          axisLabel: { fontSize: 9, formatter: (v:number) => `${(v/1000).toFixed(0)}K` },
          splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
        },
        {
          type: 'value', name: 'GVA (Rs.)',
          nameTextStyle: { fontSize: 9 },
          max: Math.ceil(maxLine * 1.2 / 50000) * 50000,
          axisLabel: { fontSize: 9, formatter: (v:number) => `${(v/100000).toFixed(1)}L` },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: 'Emolument per HWE (Formal)', type: 'bar', barGap: '5%', barMaxWidth: 30,
          data: data.map(d => d.emolumentFormal),
          itemStyle: { color: '#2563eb', borderRadius: [3,3,0,0] },
          label: {
            show: true, position: 'top', fontSize: 8,
            formatter: (p:any) => `${(p.value/1000).toFixed(0)}K`, color: '#374151'
          }
        },
        {
          name: 'Emolument per HWE (Informal)', type: 'bar', barGap: '5%', barMaxWidth: 30,
          data: data.map(d => d.emolumentInformal),
          itemStyle: { color: '#f97316', borderRadius: [3,3,0,0] },
          label: {
            show: true, position: 'top', fontSize: 8,
            formatter: (p:any) => `${(p.value/1000).toFixed(0)}K`, color: '#374151'
          }
        },
        {
          name: 'GVA per Market Estab.', type: 'line', yAxisIndex: 1,
          smooth: true, symbol: 'circle', symbolSize: 6,
          data: data.map(d => d.gvaPerMarket),
          lineStyle: { color: '#7c3aed', width: 2.5 },
          itemStyle: { color: '#7c3aed' }
        },
        {
          name: 'GVA per Worker', type: 'line', yAxisIndex: 1,
          smooth: true, symbol: 'diamond', symbolSize: 6,
          data: data.map(d => d.gvaPerWorker),
          lineStyle: { color: '#0891b2', width: 2.5, type: 'dashed' },
          itemStyle: { color: '#0891b2' }
        }
      ]
    };
  }, [data]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
      <div className="flex items-center gap-1.5 mb-1">
        <Activity size={13} className="text-purple-600" />
        <span className="text-xs font-semibold text-gray-700">Economic Indicators (2023)</span>
      </div>
      <ReactECharts option={option} style={{ height: 270 }} notMerge />
    </div>
  );
};

export default EconomicIndicatorsChart;
