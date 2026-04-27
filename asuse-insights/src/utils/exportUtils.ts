import { DataRecord } from '../types';

const EXPORT_BACKGROUND = '#eef1f7';

function getExportDimensions(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const scrollWidth = Math.max(el.scrollWidth, Math.ceil(rect.width));
  const scrollHeight = Math.max(el.scrollHeight, Math.ceil(rect.height));
  return { scrollWidth, scrollHeight };
}

async function renderDashboardCanvas(el: HTMLElement, scale: number) {
  const html2canvas = (await import('html2canvas')).default;
  const { scrollWidth, scrollHeight } = getExportDimensions(el);

  return html2canvas(el, {
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: EXPORT_BACKGROUND,
    logging: false,
    width: scrollWidth,
    height: scrollHeight,
    windowWidth: scrollWidth,
    windowHeight: scrollHeight,
    scrollX: 0,
    scrollY: 0,
    onclone: (clonedDoc) => {
      const clonedEl = clonedDoc.getElementById(el.id) as HTMLElement | null;
      if (clonedEl) {
        clonedEl.style.width = `${scrollWidth}px`;
        clonedEl.style.minWidth = `${scrollWidth}px`;
        clonedEl.style.maxWidth = 'none';
        clonedEl.style.overflow = 'visible';
      }
      clonedDoc.documentElement.style.overflow = 'visible';
      clonedDoc.body.style.overflow = 'visible';
      clonedDoc.body.style.width = `${scrollWidth}px`;
      clonedDoc.body.style.minHeight = `${scrollHeight}px`;
    }
  });
}

export async function exportAsImage(elementId: string, filename = 'dashboard') {
  const el = document.getElementById(elementId) as HTMLElement | null;
  if (!el) return;
  const canvas = await renderDashboardCanvas(el, 3.5);
  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function exportAsPDF(elementId: string, filename = 'dashboard') {
  const { jsPDF } = await import('jspdf');
  const el = document.getElementById(elementId) as HTMLElement | null;
  if (!el) return;
  const canvas = await renderDashboardCanvas(el, 1.5);
  const imgData = canvas.toDataURL('image/jpeg', 0.92);

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width, canvas.height]
  });

  pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width, canvas.height);
  pdf.save(`${filename}.pdf`);
}

export function exportTableToCSV(data: DataRecord[], filename = 'asuse_data') {
  const headers = [
    'State/UT', 'Year', 'Quarter', 'Sector', 'Activity Category',
    'No. of Establishments', 'No. of Workers', '% Female Workers', '% Male Workers',
    '% HWE', '% Proprietary & Partnership', '% Using Internet', '% Registered',
    'Emolument per HWE (Formal) ₹', 'Emolument per HWE (Informal) ₹',
    'GVA per Market Establishment ₹', 'GVA per Worker ₹', 'Sample Count'
  ];
  const rows = data.map(r => [
    r.state, r.year, r.quarter, r.sector, r.activityCategory,
    r.noOfEstablishments, r.noOfWorkers, r.pctFemaleWorkers, r.pctMaleWorkers,
    r.pctHWE, r.pctProprietaryPartnership, r.pctUsingInternet, r.pctRegistered,
    r.emolumentPerHWEFormal, r.emolumentPerHWEInformal,
    r.gvaPerMarketEstablishment, r.gvaPerWorker, r.sampleCount
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
