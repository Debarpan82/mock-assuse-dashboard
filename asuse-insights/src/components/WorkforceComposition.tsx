import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { KPIData } from '../types';
import { PieChart } from 'lucide-react';

interface Props { data: KPIData; }

function donutOption(
  title: string,
  value: number,
  remainder: number,
  colors: [string, string],
  label1: string,
  label2: string
) {
  return {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', textStyle: { fontSize: 10 } },
    series: [{
      type: 'pie',
      radius: ['52%','78%'],
      center: ['50%','52%'],
      data: [
        { value, name: label1, itemStyle: { color: colors[0] } },
        { value: remainder, name: label2, itemStyle: { color: '#e5e7eb' } }
      ],
      label: {
        show: true, position: 'center',
        formatter: () => `{val|${value.toFixed(1)}%}\n{lbl|${label1}}`,
        rich: {
          val: { fontSize: 16, fontWeight: '700', color: colors[0], fontFamily: 'IBM Plex Mono', lineHeight: 22 },
          lbl: { fontSize: 9, color: '#6b7280', lineHeight: 14 }
        }
      },
      emphasis: { scale: false },
      labelLine: { show: false }
    }]
  };
}

const WorkforceComposition: React.FC<Props> = ({ data }) => {
  const femaleOpt = useMemo(() =>
    donutOption('Female', data.pctFemaleWorkers, 100 - data.pctFemaleWorkers,
      ['#db2777','#f9a8d4'], 'Female', 'Male'), [data]);

  const hweOpt = useMemo(() =>
    donutOption('HWE', data.pctHWE, 100 - data.pctHWE,
      ['#f97316','#fed7aa'], 'HWE', 'Non-HWE'), [data]);

  const ppOpt = useMemo(() => ({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', textStyle: { fontSize: 10 } },
    series: [{
      type: 'pie', radius: ['52%','78%'], center: ['50%','52%'],
      data: [
        { value: 63.2, name: 'Proprietary &\nPartnership', itemStyle: { color: '#16a34a' } },
        { value: 36.8, name: 'Others', itemStyle: { color: '#e5e7eb' } }
      ],
      label: {
        show: true, position: 'center',
        formatter: () => `{val|63.2%}\n{lbl|Prop. & Partner}`,
        rich: {
          val: { fontSize: 16, fontWeight: '700', color: '#16a34a', fontFamily: 'IBM Plex Mono', lineHeight: 22 },
          lbl: { fontSize: 9, color: '#6b7280', lineHeight: 14 }
        }
      },
      emphasis: { scale: false },
      labelLine: { show: false }
    }]
  }), []);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 chart-card">
      <div className="flex items-center gap-1.5 mb-2">
        <PieChart size={13} className="text-pink-600" />
        <span className="text-xs font-semibold text-gray-700">Workforce Composition (2023)</span>
      </div>
      <div className="grid grid-cols-3 gap-1">
        <div>
          <p className="text-[10px] text-center text-gray-500 font-medium mb-0.5">% Female Workers</p>
          <ReactECharts option={femaleOpt} style={{ height: 140 }} notMerge />
          <div className="flex justify-center gap-3 mt-0.5">
            <span className="text-[9px] text-pink-600 font-semibold">● {data.pctFemaleWorkers.toFixed(1)}% Female</span>
            <span className="text-[9px] text-gray-400">● {(100-data.pctFemaleWorkers).toFixed(1)}% Male</span>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-center text-gray-500 font-medium mb-0.5">% HWE</p>
          <ReactECharts option={hweOpt} style={{ height: 140 }} notMerge />
          <div className="flex justify-center gap-3 mt-0.5">
            <span className="text-[9px] text-orange-500 font-semibold">● {data.pctHWE.toFixed(1)}% HWE</span>
            <span className="text-[9px] text-gray-400">● {(100-data.pctHWE).toFixed(1)}% Non-HWE</span>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-center text-gray-500 font-medium mb-0.5">% Proprietary & Partnership</p>
          <ReactECharts option={ppOpt} style={{ height: 140 }} notMerge />
          <div className="flex justify-center gap-3 mt-0.5">
            <span className="text-[9px] text-green-600 font-semibold">● 63.2% Prop. & Partner</span>
            <span className="text-[9px] text-gray-400">● 36.8% Others</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkforceComposition;
