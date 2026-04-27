import React, { useState, useCallback } from 'react';
import Header from './Header';
import FilterPanel from './FilterPanel';
import KPICards from './KPICards';
import TrendsChart from './TrendsChart';
import StateEstablishmentsCharts from './StateEstablishmentsCharts';
import StateComparisonChart from './StateComparisonChart';
import SectorRuralUrbanChart from './SectorRuralUrbanChart';
import WorkforceComposition from './WorkforceComposition';
import EconomicIndicatorsChart from './EconomicIndicatorsChart';
import BubbleChart from './BubbleChart';
import DataTable from './DataTable';

import { FilterState } from '../types';
import {
  getKPIData, getTrendData, getStateChartData,
  getStateComparisonData, getSectorCategoryData,
  getEconomicData, getBubbleData, getTableData
} from '../api/dataService';
import { ALL_DATA } from '../data/mockData';

const DEFAULT_FILTERS: FilterState = {
  year: '2023', quarter: 'Q4', sector: 'Combined',
  stateUT: 'All India', activityCategory: 'All Activities',
  indicator: 'noOfEstablishments'
};

const Dashboard: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [trendIndicators, setTrendIndicators] = useState<string[]>(['noOfEstablishments', 'noOfWorkers']);
  const [compIndicator, setCompIndicator] = useState('noOfEstablishments');
  const [sectorIndicator, setSectorIndicator] = useState('noOfEstablishments');
  const [tablePage, setTablePage] = useState(1);
  const [tablePageSize, setTablePageSize] = useState(10);

  // Derived data
  const kpiData = getKPIData({ ...filters });
  const trendData = getTrendData({
    year: 'All',
    quarter: 'All',
    sector: filters.sector,
    stateUT: filters.stateUT,
    activityCategory: filters.activityCategory
  });
  const stateChartData = getStateChartData(filters);
  const stateCompData = getStateComparisonData(filters, compIndicator);
  const sectorCatData = getSectorCategoryData(filters, sectorIndicator);
  const economicData = getEconomicData(filters);
  const bubbleData = getBubbleData(filters);
  const { data: tableData, total: tableTotal } = getTableData(filters, tablePage, tablePageSize);

  const handleFilterChange = useCallback((f: FilterState) => {
    setFilters(f);
    setTablePage(1);
  }, []);

  const dataAsOn = `Q${filters.quarter === 'All' ? '4' : filters.quarter.replace('Q', '')} ${filters.year === 'All' ? '2023' : filters.year}`;

  const widgetClassName = 'bg-white rounded-xl border border-white/80 shadow-sm p-2';

  return (
    <div id="dashboard-root" className="min-h-screen" style={{ background: '#eef1f7' }}>
      <Header dataAsOn={dataAsOn} />
      <FilterPanel filters={filters} onChange={handleFilterChange} />

      <div className="px-3 py-2 space-y-2">
        {/* KPI Cards */}
        <div className="bg-white/60 rounded-xl border border-white/80 shadow-sm -mx-1 px-1 py-1">
          <KPICards data={kpiData} />
        </div>

        {/* Charts in a uniform 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
          <div className={widgetClassName}>
            <TrendsChart
              data={trendData}
              selectedIndicators={trendIndicators}
              onIndicatorChange={setTrendIndicators}
            />
          </div>

          <div className={widgetClassName}>
            <StateEstablishmentsCharts data={stateChartData} />
          </div>

          <div className={widgetClassName}>
            <StateComparisonChart
              data={stateCompData}
              indicator={compIndicator}
              onIndicatorChange={setCompIndicator}
            />
          </div>

          <div className={widgetClassName}>
            <SectorRuralUrbanChart
              data={sectorCatData}
              indicator={sectorIndicator}
              onIndicatorChange={setSectorIndicator}
            />
          </div>

          <div className={widgetClassName}>
            <WorkforceComposition data={kpiData} />
          </div>

          <div className={widgetClassName}>
            <EconomicIndicatorsChart data={economicData} />
          </div>

          <div className="col-span-full bg-white rounded-xl shadow-sm p-2">
            <BubbleChart data={bubbleData} />
          </div>
        </div>

        {/* Data Table */}
        <div className="col-span-full bg-white rounded-xl shadow-sm p-2">
          <DataTable
            data={tableData}
            total={tableTotal}
            page={tablePage}
            pageSize={tablePageSize}
            onPageChange={setTablePage}
            onPageSizeChange={setTablePageSize}
            allData={ALL_DATA.filter(r =>
              (filters.year === 'All' || r.year === parseInt(filters.year)) &&
              (filters.quarter === 'All' || r.quarter === filters.quarter) &&
              (filters.sector === 'Combined' ? true : r.sector === filters.sector) &&
              (filters.stateUT === 'All India' || r.state === filters.stateUT) &&
              r.activityCategory === filters.activityCategory
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
