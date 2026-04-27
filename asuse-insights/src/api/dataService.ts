import { ALL_DATA } from '../data/mockData';
import {
  DataRecord, KPIData, TrendPoint, StateChartData,
  SectorCategoryData, EconomicData, BubblePoint,
  TOP_STATES, ACTIVITY_CATEGORIES
} from '../types';

export interface FilterCriteria {
  year: string;
  quarter: string;
  sector: string;
  stateUT: string;
  activityCategory: string;
}

function filterData(criteria: FilterCriteria): DataRecord[] {
  return ALL_DATA.filter(r => {
    if (criteria.year !== 'All' && r.year !== parseInt(criteria.year)) return false;
    if (criteria.quarter !== 'All' && r.quarter !== criteria.quarter) return false;
    if (criteria.sector !== 'Combined' && r.sector !== criteria.sector) return false;
    if (criteria.stateUT !== 'All India' && r.state !== criteria.stateUT) return false;
    if (criteria.activityCategory !== 'All Activities' && r.activityCategory !== criteria.activityCategory) return false;
    return true;
  });
}

function avg(arr: number[]): number {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}
function sum(arr: number[]): number {
  return arr.reduce((a, b) => a + b, 0);
}

export function getKPIData(criteria: FilterCriteria): KPIData {
  // Current period
  const current = filterData({ ...criteria });
  // Previous quarter
  const qMap: Record<string, string> = { Q1: 'Q4', Q2: 'Q1', Q3: 'Q2', Q4: 'Q3' };
  const prevYear: Record<string, string> = { Q1: String(parseInt(criteria.year) - 1), Q2: criteria.year, Q3: criteria.year, Q4: criteria.year };

  const prevQ = criteria.quarter === 'All' ? 'All' : qMap[criteria.quarter];
  const prevYr = criteria.quarter === 'All' ? criteria.year : (prevQ === 'Q4' ? prevYear['Q1'] : criteria.year);

  const prev = filterData({ ...criteria, quarter: prevQ, year: prevYr === criteria.year ? criteria.year : prevYr });

  // Focus on All Activities & Combined for KPIs
  const baseFilter = (arr: DataRecord[]) =>
    arr.filter(r => r.activityCategory === (criteria.activityCategory === 'All Activities' ? 'All Activities' : criteria.activityCategory)
      && r.sector === (criteria.sector === 'Combined' ? 'Combined' : criteria.sector));

  const c = baseFilter(current);
  const p = baseFilter(prev);

  const calc = (arr: DataRecord[]) => ({
    noOfEstablishments: sum(arr.map(r => r.noOfEstablishments)),
    noOfWorkers: sum(arr.map(r => r.noOfWorkers)),
    pctFemaleWorkers: parseFloat(avg(arr.map(r => r.pctFemaleWorkers)).toFixed(1)),
    pctHWE: parseFloat(avg(arr.map(r => r.pctHWE)).toFixed(1)),
    pctUsingInternet: parseFloat(avg(arr.map(r => r.pctUsingInternet)).toFixed(1)),
    pctRegistered: parseFloat(avg(arr.map(r => r.pctRegistered)).toFixed(1)),
    emolumentPerHWEFormal: Math.round(avg(arr.map(r => r.emolumentPerHWEFormal))),
    emolumentPerHWEInformal: Math.round(avg(arr.map(r => r.emolumentPerHWEInformal))),
    gvaPerMarketEstablishment: Math.round(avg(arr.map(r => r.gvaPerMarketEstablishment))),
    gvaPerWorker: Math.round(avg(arr.map(r => r.gvaPerWorker)))
  });

  const cv = calc(c.length ? c : current.slice(0, 10));
  const pv = calc(p.length ? p : prev.slice(0, 10));

  const pctChange = (curr: number, prev: number) =>
    prev ? parseFloat(((curr - prev) / prev * 100).toFixed(1)) : 0;
  const ppChange = (curr: number, prev: number) =>
    parseFloat((curr - prev).toFixed(1));

  return {
    ...cv,
    changes: {
      noOfEstablishments: pctChange(cv.noOfEstablishments, pv.noOfEstablishments),
      noOfWorkers: pctChange(cv.noOfWorkers, pv.noOfWorkers),
      pctFemaleWorkers: ppChange(cv.pctFemaleWorkers, pv.pctFemaleWorkers),
      pctHWE: ppChange(cv.pctHWE, pv.pctHWE),
      pctUsingInternet: ppChange(cv.pctUsingInternet, pv.pctUsingInternet),
      pctRegistered: ppChange(cv.pctRegistered, pv.pctRegistered),
      emolumentPerHWEFormal: pctChange(cv.emolumentPerHWEFormal, pv.emolumentPerHWEFormal),
      emolumentPerHWEInformal: pctChange(cv.emolumentPerHWEInformal, pv.emolumentPerHWEInformal),
      gvaPerMarketEstablishment: pctChange(cv.gvaPerMarketEstablishment, pv.gvaPerMarketEstablishment),
      gvaPerWorker: pctChange(cv.gvaPerWorker, pv.gvaPerWorker)
    }
  };
}

export function getTrendData(criteria: FilterCriteria): TrendPoint[] {
  const points: TrendPoint[] = [];
  const years = criteria.year === 'All' ? [2021, 2022, 2023] : [parseInt(criteria.year)];
  const quarters = criteria.quarter === 'All' ? ['Q1', 'Q2', 'Q3', 'Q4'] : [criteria.quarter];

  for (const yr of years) {
    for (const q of quarters) {
      const filtered = ALL_DATA.filter(r =>
        r.year === yr && r.quarter === q && r.sector === criteria.sector
        && r.state === criteria.stateUT
        && r.activityCategory === criteria.activityCategory
      );
      if (!filtered.length) continue;
      points.push({
        quarter: `${q} ${yr}`,
        noOfEstablishments: sum(filtered.map(r => r.noOfEstablishments)),
        noOfWorkers: sum(filtered.map(r => r.noOfWorkers)),
        pctFemaleWorkers: parseFloat(avg(filtered.map(r => r.pctFemaleWorkers)).toFixed(1)),
        gvaPerWorker: Math.round(avg(filtered.map(r => r.gvaPerWorker))),
        pctHWE: parseFloat(avg(filtered.map(r => r.pctHWE)).toFixed(1)),
        pctUsingInternet: parseFloat(avg(filtered.map(r => r.pctUsingInternet)).toFixed(1)),
        pctRegistered: parseFloat(avg(filtered.map(r => r.pctRegistered)).toFixed(1)),
        emolumentPerHWEFormal: Math.round(avg(filtered.map(r => r.emolumentPerHWEFormal))),
        emolumentPerHWEInformal: Math.round(avg(filtered.map(r => r.emolumentPerHWEInformal))),
        gvaPerMarketEstablishment: Math.round(avg(filtered.map(r => r.gvaPerMarketEstablishment))),
        pctProprietaryPartnership: parseFloat(avg(filtered.map(r => r.pctProprietaryPartnership)).toFixed(1))
      });
    }
  }
  return points;
}

export function getStateChartData(criteria: FilterCriteria): StateChartData[] {
  const targetStates = TOP_STATES;
  return targetStates.map(state => {
    const getVal = (ac: string) => {
      const rows = ALL_DATA.filter(r =>
        r.state === state && r.sector === criteria.sector
        && r.activityCategory === ac
        && (criteria.year === 'All' || r.year === parseInt(criteria.year))
        && (criteria.quarter === 'All' || r.quarter === criteria.quarter)
      );
      return Math.round(avg(rows.map(r => r.noOfEstablishments)));
    };
    const mfg = getVal('Manufacturing');
    const trade = getVal('Trade');
    const acc = getVal('Accommodation & Food');
    const ts = getVal('Transport & Storage');
    const ic = getVal('Information & Communication');
    const os = getVal('Other Services');
    return {
      state,
      manufacturing: mfg,
      trade,
      accommodationFood: acc,
      transportStorage: ts,
      informationCommunication: ic,
      otherServices: os,
      total: mfg + trade + acc + ts + ic + os
    };
  }).sort((a, b) => b.total - a.total);
}

export function getStateComparisonData(criteria: FilterCriteria, indicator: string): {
  state: string; rural: number; urban: number;
}[] {
  return TOP_STATES.map(state => {
    const get = (sec: string) => {
      const rows = ALL_DATA.filter(r =>
        r.state === state && r.sector === sec
        && r.activityCategory === criteria.activityCategory
        && (criteria.year === 'All' || r.year === parseInt(criteria.year))
        && (criteria.quarter === 'All' || r.quarter === criteria.quarter)
      );
      if (!rows.length) return 0;
      const key = indicator as keyof DataRecord;
      const vals = rows.map(r => Number(r[key]));
      return indicator === 'noOfEstablishments' || indicator === 'noOfWorkers'
        ? sum(vals) : Math.round(avg(vals));
    };
    return { state, rural: get('Rural'), urban: get('Urban') };
  }).sort((a, b) => (b.rural + b.urban) - (a.rural + a.urban));
}

export function getSectorCategoryData(criteria: FilterCriteria, indicator: string): SectorCategoryData[] {
  const cats = ACTIVITY_CATEGORIES.filter(c => c !== 'All Activities');
  return cats.map(cat => {
    const get = (sec: string) => {
      const rows = ALL_DATA.filter(r =>
        r.state === criteria.stateUT
        && r.sector === sec && r.activityCategory === cat
        && (criteria.year === 'All' || r.year === parseInt(criteria.year))
        && (criteria.quarter === 'All' || r.quarter === criteria.quarter)
      );
      if (!rows.length) return 0;
      const key = indicator as keyof DataRecord;
      const vals = rows.map(r => Number(r[key]));
      return indicator === 'noOfEstablishments' || indicator === 'noOfWorkers'
        ? sum(vals) : Math.round(avg(vals));
    };
    return { category: cat, rural: get('Rural'), urban: get('Urban'), combined: get('Combined') };
  });
}

export function getEconomicData(criteria: FilterCriteria): EconomicData[] {
  const cats = ACTIVITY_CATEGORIES.filter(c => c !== 'All Activities');
  return cats.map(cat => {
    const rows = ALL_DATA.filter(r =>
      r.state === criteria.stateUT && r.sector === criteria.sector
      && r.activityCategory === cat
      && (criteria.year === 'All' || r.year === parseInt(criteria.year))
      && (criteria.quarter === 'All' || r.quarter === criteria.quarter)
    );
    return {
      category: cat,
      emolumentFormal: Math.round(avg(rows.map(r => r.emolumentPerHWEFormal))),
      emolumentInformal: Math.round(avg(rows.map(r => r.emolumentPerHWEInformal))),
      gvaPerMarket: Math.round(avg(rows.map(r => r.gvaPerMarketEstablishment))),
      gvaPerWorker: Math.round(avg(rows.map(r => r.gvaPerWorker)))
    };
  });
}

export function getBubbleData(criteria: FilterCriteria): BubblePoint[] {
  return TOP_STATES.map(state => {
    const rows = ALL_DATA.filter(r =>
      r.state === state && r.sector === criteria.sector
      && r.activityCategory === criteria.activityCategory
      && (criteria.year === 'All' || r.year === parseInt(criteria.year))
      && (criteria.quarter === 'All' || r.quarter === criteria.quarter)
    );
    if (!rows.length) return null;
    return {
      state,
      x: Math.round(avg(rows.map(r => r.pctUsingInternet))),
      y: Math.round(avg(rows.map(r => r.pctRegistered))),
      size: sum(rows.map(r => r.noOfEstablishments)),
      pctFemale: parseFloat(avg(rows.map(r => r.pctFemaleWorkers)).toFixed(1)),
      gvaPerWorker: Math.round(avg(rows.map(r => r.gvaPerWorker)))
    };
  }).filter(Boolean) as BubblePoint[];
}

export function getTableData(criteria: FilterCriteria, page: number, pageSize: number): {
  data: DataRecord[]; total: number;
} {
  const filtered = filterData(criteria)
    .filter(r => r.activityCategory === criteria.activityCategory);
  const total = filtered.length;
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);
  return { data, total };
}
