import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { StateChartData } from '../types';
import { Map } from 'lucide-react';

interface Props { data: StateChartData[] }

const COLORS = {
  Manufacturing: '#2563eb',
  Trade: '#16a34a',
  'Accommodation & Food': '#ea580c',
  'Transport & Storage': '#7c3aed',
  'Information & Communication': '#0891b2',
  'Other Services': '#9ca3af'
};

const CATS = ['Manufacturing', 'Trade', 'Accommodation & Food', 'Transport & Storage', 'Information & Communication', 'Other Services'] as const;
const CAT_KEYS = ['manufacturing', 'trade', 'accommodationFood', 'transportStorage', 'informationCommunication', 'otherServices'] as const;

const shortLabel = (s: string) => {
  const m: Record<string,string> = {
    'Accommodation & Food': 'Acc. & Food',
    'Information & Communication': 'Info & Comm',
    'Transport & Storage': 'Transport'
  };
  return m[s] || s;
};

function getAbsOption(data: StateChartData[]) {
  const states = data.map(d => d.state);
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' },
      formatter: (params: any[]) => {
        const total = params.reduce((s: number, p: any) => s + (p.value || 0), 0);
        const rows = params.map((p: any) => `<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${p.color};margin-right:4px"></span>${p.seriesName}: <b>${(p.value/1e6).toFixed(2)}M</b>`).join('<br/>');
        return `<b>${params[0]?.name}</b><br/>${rows}<br/><b>Total: ${(total/1e6).toFixed(2)}M</b>`;
      }
    },
    legend: { data: CATS.map(shortLabel), top: 0, textStyle: { fontSize: 9 }, itemWidth: 10, itemHeight: 8, left: 0 },
    grid: { left: 80, right: 12, top: 32, bottom: 8 },
    xAxis: {
      type: 'value',
      axisLabel: { fontSize: 9, formatter: (v: number) => `${(v/1e6).toFixed(0)}M` },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    yAxis: {
      type: 'category', data: [...states].reverse(),
      axisLabel: { fontSize: 9, width: 75, overflow: 'truncate' }
    },
    series: CATS.map((cat, i) => ({
      name: shortLabel(cat),
      type: 'bar', stack: 'total',
      barMaxWidth: 16,
      data: [...data].reverse().map(d => d[CAT_KEYS[i]]),
      itemStyle: { color: COLORS[cat] }
    }))
  };
}

function getPctOption(data: StateChartData[]) {
  const states = data.map(d => d.state);
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis', axisPointer: { type: 'shadow' },
      textStyle: { fontSize: 10, fontFamily: 'IBM Plex Sans' },
      formatter: (params: any[]) => {
        const rows = params.map((p: any) => `<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${p.color};margin-right:4px"></span>${p.seriesName}: <b>${p.value?.toFixed(1)}%</b>`).join('<br/>');
        return `<b>${params[0]?.name}</b><br/>${rows}`;
      }
    },
    legend: { data: CATS.map(shortLabel), top: 0, textStyle: { fontSize: 9 }, itemWidth: 10, itemHeight: 8, left: 0 },
    grid: { left: 80, right: 12, top: 32, bottom: 8 },
    xAxis: {
      type: 'value', max: 100,
      axisLabel: { fontSize: 9, formatter: (v: number) => `${v}%` },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    yAxis: {
      type: 'category', data: [...states].reverse(),
      axisLabel: { fontSize: 9, width: 75, overflow: 'truncate' }
    },
    series: CATS.map((cat, i) => ({
      name: shortLabel(cat),
      type: 'bar', stack: 'total',
      barMaxWidth: 16,
      data: [...data].reverse().map(d => {
        const total = d.total || 1;
        return parseFloat(((d[CAT_KEYS[i]] / total) * 100).toFixed(1));
      }),
      itemStyle: { color: COLORS[cat] }
    }))
  };
}

const StateEstablishmentsCharts: React.FC<Props> = ({ data }) => {
  const absOpt = useMemo(() => getAbsOption(data), [data]);
  const pctOpt = useMemo(() => getPctOption(data), [data]);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-2">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
        <div className="flex items-center gap-1.5 mb-1">
          <Map size={13} className="text-green-600" />
          <span className="text-xs font-semibold text-gray-700">State wise – Establishments by Activity Category</span>
        </div>
        <ReactECharts option={absOpt} style={{ height: 240 }} notMerge />
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
        <div className="flex items-center gap-1.5 mb-1">
          <Map size={13} className="text-indigo-600" />
          <span className="text-xs font-semibold text-gray-700">State wise – Establishments by Activity Category (%)</span>
        </div>
        <ReactECharts option={pctOpt} style={{ height: 240 }} notMerge />
      </div>
    </div>
  );
};

export default StateEstablishmentsCharts;
