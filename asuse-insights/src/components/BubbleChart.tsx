import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { BubblePoint } from '../types';
import { ScatterChart } from 'lucide-react';

interface Props { data: BubblePoint[]; }

const COLORS = [
  '#2563eb','#16a34a','#ea580c','#7c3aed','#0891b2',
  '#db2777','#f59e0b','#64748b','#10b981','#6366f1'
];

const BubbleChart: React.FC<Props> = ({ data }) => {
  const maxSize = Math.max(...data.map(d => d.size), 1);

  const option = useMemo(() => ({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      confine: true,
      textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' },
      formatter: (p: any) => {
        const raw = Array.isArray(p?.data?.value) ? p.data.value : [];
        const state = raw[3] ?? p?.name ?? 'N/A';
        const internet = raw[0] ?? 0;
        const registered = raw[1] ?? 0;
        const establishments = raw[2] ?? 0;
        const femaleWorkers = raw[4] ?? 0;
        const gvaPerWorker = raw[5];
        const gvaText = typeof gvaPerWorker === 'number'
          ? `Rs.${gvaPerWorker.toLocaleString('en-IN')}`
          : 'N/A';

        return `<b style="font-size:11px">${state}</b><br/>
          <span style="color:#6b7280;font-size:9px">% Using Internet:</span> <b>${internet}%</b><br/>
          <span style="color:#6b7280;font-size:9px">% Registered:</span> <b>${registered}%</b><br/>
          <span style="color:#6b7280;font-size:9px">Establishments:</span> <b>${(establishments / 1e5).toFixed(2)}L</b><br/>
          <span style="color:#6b7280;font-size:9px">% Female Workers:</span> <b>${femaleWorkers}%</b><br/>
          <span style="color:#6b7280;font-size:9px">GVA per Worker:</span> <b>${gvaText}</b>`;
      }
    },
    grid: { left: 48, right: 20, top: 20, bottom: 48 },
    xAxis: {
      name: '% Establishments Using Internet',
      nameLocation: 'middle', nameGap: 28,
      nameTextStyle: { fontSize: 9, color: '#6b7280' },
      type: 'value', min: 20, max: 70,
      axisLabel: { fontSize: 9, formatter: (v:number) => `${v}%` },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    yAxis: {
      name: '% Registered Establishments',
      nameLocation: 'middle', nameGap: 36,
      nameTextStyle: { fontSize: 9, color: '#6b7280' },
      type: 'value', min: 10, max: 50,
      axisLabel: { fontSize: 9, formatter: (v:number) => `${v}%` },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    series: [{
      type: 'scatter',
      symbolSize: (val: number[]) => Math.max(12, Math.min(60, (val[2] / maxSize) * 60 + 12)),
      data: data.map((d, i) => ({
        value: [d.x, d.y, d.size, d.state, d.pctFemale, d.gvaPerWorker],
        itemStyle: { color: COLORS[i % COLORS.length], opacity: 0.82 },
        label: {
          show: true,
          formatter: (p: any) => p?.data?.value?.[3] ?? '',
          position: 'top',
          fontSize: 8,
          color: '#374151',
          fontWeight: '500'
        }
      })),
      emphasis: {
        focus: 'self',
        itemStyle: { shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.2)' }
      }
    }],
    graphic: [{
      type: 'text',
      left: 'center', bottom: 4,
      style: {
        text: 'Bubble size = No. of Establishments  |  Color = State',
        font: '9px IBM Plex Sans', fill: '#9ca3af'
      }
    }]
  }), [data, maxSize]);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card w-full">
      <div className="flex items-center gap-1.5 mb-1">
        <ScatterChart size={13} className="text-cyan-600" />
        <span className="text-xs font-semibold text-gray-700">
          State wise – Internet Usage vs Registration (Bubble = Establishments)
        </span>
      </div>
      <ReactECharts option={option} style={{ height: 300, width: '100%' }} notMerge />
    </div>
  );
};

export default BubbleChart;
