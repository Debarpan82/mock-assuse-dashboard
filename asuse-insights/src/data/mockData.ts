import { DataRecord, STATES, SECTORS, ACTIVITY_CATEGORIES } from '../types';

// Seeded pseudo-random number generator for reproducible data
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// State base characteristics
const STATE_PARAMS: Record<string, {
  estabBase: number; workerMult: number; femaleBase: number;
  hweBase: number; internetBase: number; regBase: number;
  emolFormal: number; emolInformal: number; gvaMarket: number; gvaWorker: number;
  ppBase: number; sampleBase: number;
}> = {
  'All India':                { estabBase: 24566789, workerMult: 2.76, femaleBase: 18.7, hweBase: 73.6, internetBase: 38.9, regBase: 25.4, emolFormal: 16752, emolInformal: 7128, gvaMarket: 535430, gvaWorker: 148906, ppBase: 63.2, sampleBase: 13248 },
  'Uttar Pradesh':            { estabBase: 3536923,  workerMult: 2.62, femaleBase: 17.8, hweBase: 72.1, internetBase: 32.1, regBase: 20.3, emolFormal: 15232, emolInformal: 6456, gvaMarket: 425365, gvaWorker: 112543, ppBase: 61.1, sampleBase: 8765 },
  'Maharashtra':              { estabBase: 1536923,  workerMult: 2.81, femaleBase: 19.2, hweBase: 72.8, internetBase: 42.7, regBase: 28.6, emolFormal: 17892, emolInformal: 7654, gvaMarket: 612345, gvaWorker: 156789, ppBase: 64.5, sampleBase: 7654 },
  'Tamil Nadu':               { estabBase: 1285501,  workerMult: 2.74, femaleBase: 22.1, hweBase: 74.3, internetBase: 44.5, regBase: 30.2, emolFormal: 18123, emolInformal: 7834, gvaMarket: 589234, gvaWorker: 162345, ppBase: 65.3, sampleBase: 6543 },
  'West Bengal':              { estabBase: 1010345,  workerMult: 2.65, femaleBase: 16.8, hweBase: 71.5, internetBase: 35.8, regBase: 22.7, emolFormal: 14567, emolInformal: 6234, gvaMarket: 398765, gvaWorker: 108976, ppBase: 60.2, sampleBase: 5432 },
  'Karnataka':                { estabBase: 875432,   workerMult: 2.72, femaleBase: 20.3, hweBase: 73.9, internetBase: 45.2, regBase: 29.8, emolFormal: 19456, emolInformal: 8123, gvaMarket: 645789, gvaWorker: 168234, ppBase: 66.1, sampleBase: 5678 },
  'Gujarat':                  { estabBase: 812345,   workerMult: 2.78, femaleBase: 15.6, hweBase: 74.2, internetBase: 42.8, regBase: 28.3, emolFormal: 18234, emolInformal: 7923, gvaMarket: 598456, gvaWorker: 159876, ppBase: 65.8, sampleBase: 5234 },
  'Rajasthan':                { estabBase: 723456,   workerMult: 2.58, femaleBase: 16.2, hweBase: 71.8, internetBase: 33.6, regBase: 21.5, emolFormal: 14876, emolInformal: 6345, gvaMarket: 412567, gvaWorker: 115678, ppBase: 62.4, sampleBase: 4876 },
  'Madhya Pradesh':           { estabBase: 645678,   workerMult: 2.54, femaleBase: 17.4, hweBase: 70.9, internetBase: 31.2, regBase: 19.8, emolFormal: 14234, emolInformal: 5987, gvaMarket: 387654, gvaWorker: 106543, ppBase: 61.7, sampleBase: 4567 },
  'Kerala':                   { estabBase: 523456,   workerMult: 2.68, femaleBase: 24.5, hweBase: 76.4, internetBase: 52.3, regBase: 35.6, emolFormal: 19876, emolInformal: 8456, gvaMarket: 612345, gvaWorker: 167890, ppBase: 67.2, sampleBase: 4234 },
  'Bihar':                    { estabBase: 478923,   workerMult: 2.47, femaleBase: 14.5, hweBase: 68.9, internetBase: 25.6, regBase: 16.2, emolFormal: 12456, emolInformal: 5234, gvaMarket: 312567, gvaWorker: 87654, ppBase: 58.9, sampleBase: 3987 },
  'Andhra Pradesh':           { estabBase: 412345,   workerMult: 2.63, femaleBase: 19.8, hweBase: 72.6, internetBase: 38.7, regBase: 25.1, emolFormal: 16234, emolInformal: 6876, gvaMarket: 487654, gvaWorker: 132456, ppBase: 63.8, sampleBase: 3765 },
  'Telangana':                { estabBase: 389234,   workerMult: 2.71, femaleBase: 20.1, hweBase: 73.2, internetBase: 43.5, regBase: 28.9, emolFormal: 18567, emolInformal: 7876, gvaMarket: 578234, gvaWorker: 157432, ppBase: 65.1, sampleBase: 3654 },
  'Haryana':                  { estabBase: 312456,   workerMult: 2.69, femaleBase: 15.3, hweBase: 73.8, internetBase: 41.2, regBase: 27.4, emolFormal: 17654, emolInformal: 7456, gvaMarket: 523456, gvaWorker: 145678, ppBase: 64.7, sampleBase: 3456 },
  'Punjab':                   { estabBase: 298765,   workerMult: 2.66, femaleBase: 16.7, hweBase: 73.4, internetBase: 42.1, regBase: 26.8, emolFormal: 17234, emolInformal: 7234, gvaMarket: 498765, gvaWorker: 138765, ppBase: 64.3, sampleBase: 3234 },
  'Odisha':                   { estabBase: 256789,   workerMult: 2.52, femaleBase: 18.9, hweBase: 70.5, internetBase: 29.8, regBase: 18.7, emolFormal: 13456, emolInformal: 5678, gvaMarket: 356789, gvaWorker: 98765, ppBase: 60.8, sampleBase: 2987 },
  'Assam':                    { estabBase: 234567,   workerMult: 2.48, femaleBase: 17.6, hweBase: 69.8, internetBase: 27.3, regBase: 17.5, emolFormal: 13123, emolInformal: 5456, gvaMarket: 334567, gvaWorker: 92345, ppBase: 59.7, sampleBase: 2765 },
  'Chhattisgarh':             { estabBase: 198765,   workerMult: 2.51, femaleBase: 18.2, hweBase: 71.2, internetBase: 28.6, regBase: 18.1, emolFormal: 13567, emolInformal: 5678, gvaMarket: 345678, gvaWorker: 95678, ppBase: 60.5, sampleBase: 2543 },
  'Jharkhand':                { estabBase: 187654,   workerMult: 2.49, femaleBase: 17.1, hweBase: 70.1, internetBase: 27.1, regBase: 17.3, emolFormal: 13234, emolInformal: 5523, gvaMarket: 328765, gvaWorker: 91234, ppBase: 59.4, sampleBase: 2345 },
  'Uttarakhand':              { estabBase: 165432,   workerMult: 2.64, femaleBase: 19.6, hweBase: 72.9, internetBase: 38.9, regBase: 24.5, emolFormal: 16123, emolInformal: 6789, gvaMarket: 478654, gvaWorker: 129876, ppBase: 63.1, sampleBase: 2234 },
  'Himachal Pradesh':         { estabBase: 145678,   workerMult: 2.61, femaleBase: 22.3, hweBase: 74.6, internetBase: 40.2, regBase: 26.1, emolFormal: 16789, emolInformal: 7012, gvaMarket: 498234, gvaWorker: 137654, ppBase: 63.9, sampleBase: 2123 },
  'Goa':                      { estabBase: 98765,    workerMult: 2.82, femaleBase: 23.7, hweBase: 75.8, internetBase: 58.9, regBase: 42.3, emolFormal: 22345, emolInformal: 9234, gvaMarket: 712345, gvaWorker: 198765, ppBase: 68.4, sampleBase: 1876 },
  'Tripura':                  { estabBase: 87654,    workerMult: 2.45, femaleBase: 18.4, hweBase: 69.3, internetBase: 26.8, regBase: 17.1, emolFormal: 12876, emolInformal: 5345, gvaMarket: 323456, gvaWorker: 89876, ppBase: 59.1, sampleBase: 1765 },
  'Manipur':                  { estabBase: 76543,    workerMult: 2.43, femaleBase: 28.9, hweBase: 68.7, internetBase: 24.5, regBase: 15.8, emolFormal: 12567, emolInformal: 5123, gvaMarket: 298765, gvaWorker: 84567, ppBase: 58.3, sampleBase: 1654 },
  'Meghalaya':                { estabBase: 65432,    workerMult: 2.41, femaleBase: 26.7, hweBase: 67.9, internetBase: 23.4, regBase: 15.1, emolFormal: 12234, emolInformal: 4987, gvaMarket: 287654, gvaWorker: 81234, ppBase: 57.8, sampleBase: 1543 },
  'Nagaland':                 { estabBase: 56789,    workerMult: 2.39, femaleBase: 24.3, hweBase: 67.2, internetBase: 22.1, regBase: 14.5, emolFormal: 11987, emolInformal: 4876, gvaMarket: 276543, gvaWorker: 78901, ppBase: 57.2, sampleBase: 1432 },
  'Arunachal Pradesh':        { estabBase: 45678,    workerMult: 2.37, femaleBase: 21.8, hweBase: 66.5, internetBase: 21.3, regBase: 14.1, emolFormal: 11765, emolInformal: 4765, gvaMarket: 265432, gvaWorker: 76543, ppBase: 56.8, sampleBase: 1321 },
  'Mizoram':                  { estabBase: 43567,    workerMult: 2.36, femaleBase: 25.6, hweBase: 66.1, internetBase: 23.7, regBase: 15.3, emolFormal: 11876, emolInformal: 4823, gvaMarket: 271234, gvaWorker: 77654, ppBase: 57.0, sampleBase: 1265 },
  'Sikkim':                   { estabBase: 32456,    workerMult: 2.78, femaleBase: 23.2, hweBase: 75.3, internetBase: 47.8, regBase: 32.1, emolFormal: 19234, emolInformal: 8123, gvaMarket: 598765, gvaWorker: 165432, ppBase: 66.7, sampleBase: 1123 },
  'Delhi':                    { estabBase: 287654,   workerMult: 2.88, femaleBase: 17.8, hweBase: 76.9, internetBase: 61.2, regBase: 45.6, emolFormal: 23456, emolInformal: 9876, gvaMarket: 743210, gvaWorker: 205678, ppBase: 69.1, sampleBase: 3245 },
  'Chandigarh':               { estabBase: 67890,    workerMult: 2.84, femaleBase: 19.4, hweBase: 76.2, internetBase: 59.8, regBase: 43.7, emolFormal: 22876, emolInformal: 9567, gvaMarket: 723456, gvaWorker: 199876, ppBase: 68.7, sampleBase: 1678 },
  'Puducherry':               { estabBase: 54321,    workerMult: 2.75, femaleBase: 24.6, hweBase: 74.8, internetBase: 48.3, regBase: 33.5, emolFormal: 19567, emolInformal: 8234, gvaMarket: 612567, gvaWorker: 168765, ppBase: 66.9, sampleBase: 1456 },
  'Jammu & Kashmir':          { estabBase: 134567,   workerMult: 2.55, femaleBase: 13.2, hweBase: 72.1, internetBase: 34.5, regBase: 22.3, emolFormal: 15678, emolInformal: 6567, gvaMarket: 456789, gvaWorker: 125678, ppBase: 62.7, sampleBase: 2123 },
  'Ladakh':                   { estabBase: 23456,    workerMult: 2.42, femaleBase: 12.1, hweBase: 69.4, internetBase: 28.9, regBase: 18.7, emolFormal: 13876, emolInformal: 5678, gvaMarket: 365432, gvaWorker: 101234, ppBase: 59.8, sampleBase: 876 },
  'Andaman & Nicobar Islands':{ estabBase: 18765,    workerMult: 2.71, femaleBase: 20.7, hweBase: 74.5, internetBase: 46.7, regBase: 31.2, emolFormal: 18965, emolInformal: 7987, gvaMarket: 587654, gvaWorker: 161234, ppBase: 65.6, sampleBase: 765 },
  'Lakshadweep':              { estabBase: 5678,     workerMult: 2.62, femaleBase: 21.3, hweBase: 73.2, internetBase: 43.9, regBase: 29.8, emolFormal: 17876, emolInformal: 7567, gvaMarket: 556789, gvaWorker: 152345, ppBase: 64.8, sampleBase: 432 }
};

// Activity category weights (sum to 1 for each category)
const ACTIVITY_WEIGHTS: Record<string, number> = {
  'Manufacturing': 0.25,
  'Trade': 0.32,
  'Accommodation & Food': 0.12,
  'Transport & Storage': 0.11,
  'Information & Communication': 0.07,
  'Other Services': 0.13
};

const ACTIVITY_PARAMS: Record<string, {
  femaleAdj: number; hweAdj: number; internetAdj: number; regAdj: number;
  emolFormalMult: number; emolInformalMult: number; gvaMarketMult: number; gvaWorkerMult: number;
}> = {
  'Manufacturing':              { femaleAdj: -2.1, hweAdj: 3.2, internetAdj: 4.5, regAdj: 5.2, emolFormalMult: 1.13, emolInformalMult: 1.08, gvaMarketMult: 1.25, gvaWorkerMult: 1.12 },
  'Trade':                      { femaleAdj: -1.2, hweAdj: -1.5, internetAdj: 2.1, regAdj: 2.8, emolFormalMult: 0.98, emolInformalMult: 0.95, gvaMarketMult: 0.85, gvaWorkerMult: 0.92 },
  'Accommodation & Food':       { femaleAdj: 1.8, hweAdj: -3.2, internetAdj: -1.5, regAdj: -2.1, emolFormalMult: 0.88, emolInformalMult: 0.85, gvaMarketMult: 0.72, gvaWorkerMult: 0.81 },
  'Transport & Storage':        { femaleAdj: -5.6, hweAdj: 1.8, internetAdj: 1.2, regAdj: 3.5, emolFormalMult: 1.05, emolInformalMult: 0.98, gvaMarketMult: 0.95, gvaWorkerMult: 1.02 },
  'Information & Communication':{ femaleAdj: 3.4, hweAdj: 4.5, internetAdj: 18.7, regAdj: 12.3, emolFormalMult: 1.65, emolInformalMult: 1.42, gvaMarketMult: 1.78, gvaWorkerMult: 1.56 },
  'Other Services':             { femaleAdj: 4.2, hweAdj: 2.1, internetAdj: 3.8, regAdj: 4.7, emolFormalMult: 1.02, emolInformalMult: 0.96, gvaMarketMult: 0.92, gvaWorkerMult: 0.98 }
};

const SECTOR_PARAMS: Record<string, { estabMult: number; femaleAdj: number; hweAdj: number; internetAdj: number; }> = {
  'Rural':    { estabMult: 0.52, femaleAdj: -1.8, hweAdj: -3.4, internetAdj: -12.5 },
  'Urban':    { estabMult: 0.48, femaleAdj: 2.1, hweAdj: 3.8, internetAdj: 14.2 },
  'Combined': { estabMult: 1.0, femaleAdj: 0, hweAdj: 0, internetAdj: 0 }
};

// Year-over-year growth rates
const YEAR_GROWTH: Record<number, number> = { 2021: 0.94, 2022: 0.97, 2023: 1.0 };
const QUARTER_GROWTH: Record<string, number> = { Q1: 0.962, Q2: 0.975, Q3: 0.988, Q4: 1.0 };

const rng = seededRandom(42);

function jitter(val: number, pct = 0.04): number {
  return val * (1 + (rng() - 0.5) * pct);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const ALL_DATA: DataRecord[] = [];

const YEARS_LIST = [2021, 2022, 2023];
const QUARTERS_LIST = ['Q1', 'Q2', 'Q3', 'Q4'];

for (const stateKey of STATES) {
  const sp = STATE_PARAMS[stateKey];
  if (!sp) continue;

  for (const year of YEARS_LIST) {
    for (const quarter of QUARTERS_LIST) {
      for (const sector of SECTORS) {
        const secP = SECTOR_PARAMS[sector];
        const yg = YEAR_GROWTH[year];
        const qg = QUARTER_GROWTH[quarter];
        const scale = yg * qg;

        // All Activities aggregate record
        const baseEstab = Math.round(jitter(sp.estabBase * secP.estabMult * scale));
        const baseWorkers = Math.round(baseEstab * jitter(sp.workerMult));
        const baseFemale = clamp(jitter(sp.femaleBase + secP.femaleAdj), 8, 45);
        const baseHWE = clamp(jitter(sp.hweBase + secP.hweAdj), 55, 90);
        const baseInternet = clamp(jitter(sp.internetBase + secP.internetAdj), 5, 85);
        const baseReg = clamp(jitter(sp.regBase), 8, 65);
        const basePP = clamp(jitter(sp.ppBase), 45, 85);

        ALL_DATA.push({
          state: stateKey,
          year,
          quarter,
          sector,
          activityCategory: 'All Activities',
          noOfEstablishments: baseEstab,
          noOfWorkers: baseWorkers,
          pctFemaleWorkers: parseFloat(baseFemale.toFixed(1)),
          pctMaleWorkers: parseFloat((100 - baseFemale).toFixed(1)),
          pctHWE: parseFloat(baseHWE.toFixed(1)),
          pctProprietaryPartnership: parseFloat(basePP.toFixed(1)),
          pctUsingInternet: parseFloat(baseInternet.toFixed(1)),
          pctRegistered: parseFloat(baseReg.toFixed(1)),
          emolumentPerHWEFormal: Math.round(jitter(sp.emolFormal * scale, 0.06)),
          emolumentPerHWEInformal: Math.round(jitter(sp.emolInformal * scale, 0.06)),
          gvaPerMarketEstablishment: Math.round(jitter(sp.gvaMarket * scale, 0.08)),
          gvaPerWorker: Math.round(jitter(sp.gvaWorker * scale, 0.08)),
          sampleCount: Math.round(jitter(sp.sampleBase, 0.05))
        });

        // Activity category breakdown records
        for (const ac of Object.keys(ACTIVITY_WEIGHTS)) {
          const acp = ACTIVITY_PARAMS[ac];
          const weight = ACTIVITY_WEIGHTS[ac];
          const acEstab = Math.round(jitter(baseEstab * weight, 0.08));
          const acWorkers = Math.round(acEstab * jitter(sp.workerMult * (ac === 'Manufacturing' ? 1.3 : ac === 'Trade' ? 1.1 : 0.9), 0.06));
          const acFemale = clamp(jitter(baseFemale + acp.femaleAdj), 5, 50);
          const acHWE = clamp(jitter(baseHWE + acp.hweAdj), 45, 95);
          const acInternet = clamp(jitter(baseInternet + acp.internetAdj), 3, 92);
          const acReg = clamp(jitter(baseReg + (ac === 'Manufacturing' ? 4 : ac === 'Trade' ? 2 : -1)), 5, 70);
          const acPP = clamp(jitter(basePP + (ac === 'Trade' ? 3 : -2)), 40, 90);

          ALL_DATA.push({
            state: stateKey,
            year,
            quarter,
            sector,
            activityCategory: ac,
            noOfEstablishments: acEstab,
            noOfWorkers: acWorkers,
            pctFemaleWorkers: parseFloat(acFemale.toFixed(1)),
            pctMaleWorkers: parseFloat((100 - acFemale).toFixed(1)),
            pctHWE: parseFloat(acHWE.toFixed(1)),
            pctProprietaryPartnership: parseFloat(acPP.toFixed(1)),
            pctUsingInternet: parseFloat(acInternet.toFixed(1)),
            pctRegistered: parseFloat(acReg.toFixed(1)),
            emolumentPerHWEFormal: Math.round(jitter(sp.emolFormal * acp.emolFormalMult * scale, 0.08)),
            emolumentPerHWEInformal: Math.round(jitter(sp.emolInformal * acp.emolInformalMult * scale, 0.08)),
            gvaPerMarketEstablishment: Math.round(jitter(sp.gvaMarket * acp.gvaMarketMult * scale, 0.1)),
            gvaPerWorker: Math.round(jitter(sp.gvaWorker * acp.gvaWorkerMult * scale, 0.1)),
            sampleCount: Math.round(jitter(sp.sampleBase * weight * 0.85, 0.07))
          });
        }
      }
    }
  }
}

console.log(`Generated ${ALL_DATA.length} data records`);
