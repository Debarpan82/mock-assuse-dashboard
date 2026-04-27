export interface DataRecord {
  state: string;
  year: number;
  quarter: string;
  sector: string;
  activityCategory: string;
  noOfEstablishments: number;
  noOfWorkers: number;
  pctFemaleWorkers: number;
  pctMaleWorkers: number;
  pctHWE: number;
  pctProprietaryPartnership: number;
  pctUsingInternet: number;
  pctRegistered: number;
  emolumentPerHWEFormal: number;
  emolumentPerHWEInformal: number;
  gvaPerMarketEstablishment: number;
  gvaPerWorker: number;
  sampleCount: number;
}

export interface FilterState {
  year: string;
  quarter: string;
  sector: string;
  stateUT: string;
  activityCategory: string;
  indicator: string;
}

export interface KPIData {
  noOfEstablishments: number;
  noOfWorkers: number;
  pctFemaleWorkers: number;
  pctHWE: number;
  pctUsingInternet: number;
  pctRegistered: number;
  emolumentPerHWEFormal: number;
  emolumentPerHWEInformal: number;
  gvaPerMarketEstablishment: number;
  gvaPerWorker: number;
  changes: {
    noOfEstablishments: number;
    noOfWorkers: number;
    pctFemaleWorkers: number;
    pctHWE: number;
    pctUsingInternet: number;
    pctRegistered: number;
    emolumentPerHWEFormal: number;
    emolumentPerHWEInformal: number;
    gvaPerMarketEstablishment: number;
    gvaPerWorker: number;
  };
}

export interface TrendPoint {
  quarter: string;
  noOfEstablishments: number;
  noOfWorkers: number;
  pctFemaleWorkers: number;
  gvaPerWorker: number;
  pctHWE: number;
  pctUsingInternet: number;
  pctRegistered: number;
  emolumentPerHWEFormal: number;
  emolumentPerHWEInformal: number;
  gvaPerMarketEstablishment: number;
  pctProprietaryPartnership: number;
}

export interface StateChartData {
  state: string;
  manufacturing: number;
  trade: number;
  accommodationFood: number;
  transportStorage: number;
  informationCommunication: number;
  otherServices: number;
  total: number;
}

export interface SectorCategoryData {
  category: string;
  rural: number;
  urban: number;
  combined: number;
}

export interface EconomicData {
  category: string;
  emolumentFormal: number;
  emolumentInformal: number;
  gvaPerMarket: number;
  gvaPerWorker: number;
}

export interface BubblePoint {
  state: string;
  x: number;
  y: number;
  size: number;
  pctFemale: number;
  gvaPerWorker: number;
}

export const STATES = [
  'All India', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar',
  'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman & Nicobar Islands', 'Chandigarh', 'Delhi', 'Jammu & Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry'
];

export const SECTORS = ['Combined', 'Rural', 'Urban'];
export const QUARTERS = ['All', 'Q1', 'Q2', 'Q3', 'Q4'];
export const YEARS = ['All', '2021', '2022', '2023'];

export const ACTIVITY_CATEGORIES = [
  'All Activities',
  'Manufacturing',
  'Trade',
  'Accommodation & Food',
  'Transport & Storage',
  'Information & Communication',
  'Other Services'
];

export const INDICATORS = [
  { value: 'noOfEstablishments', label: 'No. of Establishments' },
  { value: 'noOfWorkers', label: 'No. of Workers' },
  { value: 'pctFemaleWorkers', label: '% Female Workers' },
  { value: 'pctMaleWorkers', label: '% Male Workers' },
  { value: 'pctHWE', label: '% HWE' },
  { value: 'pctProprietaryPartnership', label: '% Proprietary & Partnership Establishments' },
  { value: 'pctUsingInternet', label: '% Establishments Using Internet' },
  { value: 'pctRegistered', label: '% Registered Establishments' },
  { value: 'emolumentPerHWEFormal', label: 'Emolument per HWE (Formal) ₹' },
  { value: 'emolumentPerHWEInformal', label: 'Emolument per HWE (Informal) ₹' },
  { value: 'gvaPerMarketEstablishment', label: 'GVA per Market Establishment ₹' },
  { value: 'gvaPerWorker', label: 'GVA per Worker ₹' }
];

export const ACTIVITY_COLORS = {
  Manufacturing: '#2563eb',
  Trade: '#16a34a',
  'Accommodation & Food': '#ea580c',
  'Transport & Storage': '#7c3aed',
  'Information & Communication': '#0891b2',
  'Other Services': '#9ca3af'
};

export const TOP_STATES = [
  'Uttar Pradesh', 'Maharashtra', 'Tamil Nadu', 'West Bengal',
  'Karnataka', 'Gujarat', 'Rajasthan', 'Madhya Pradesh', 'Kerala', 'Bihar'
];
