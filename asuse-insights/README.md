# ASUSE Insights Dashboard

Enterprise-grade analytics dashboard replicating the eSIGMA ASUSE Insights design, built with React + TypeScript + Apache ECharts + TailwindCSS.

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x

### Installation & Run

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📊 Features

### Dashboard Sections
1. **KPI Cards (10 metrics)** — animated count-up, vs previous period comparison
2. **Trends Over Time** — multi-indicator line chart with multi-select dropdown
3. **State-wise Establishments** — horizontal stacked bar (absolute + %)
4. **State/UT Comparison** — Rural vs Urban grouped bar chart
5. **Sector Rural/Urban Chart** — Activity category-wise grouped bar
6. **Workforce Composition** — 3 donut charts (Female, HWE, Proprietary & Partnership)
7. **Economic Indicators** — Mixed bar + dual-axis line chart
8. **Bubble/Scatter Chart** — State-wise Internet Usage vs Registration (replaces map)
9. **Detailed Data Table** — Paginated, sortable, fully filterable

### Filters
- Year (2021, 2022, 2023, All)
- Quarter (Q1–Q4, All)
- Sector (Rural, Urban, Combined)
- State / UT (All India + 35 States/UTs)
- Activity Category (6 categories + All Activities)

All charts and the data table update automatically on filter change.

### Indicators (Selectable per chart)
- No. of Establishments
- No. of Workers
- % Female Workers / % Male Workers
- % HWE (Household Worker Equivalent)
- % Proprietary & Partnership Establishments
- % Establishments Using Internet
- % Registered Establishments
- Emolument per HWE (Formal / Informal)
- GVA per Market Establishment
- GVA per Worker

### Export
- **Dashboard → PNG** — full page screenshot
- **Dashboard → PDF** — landscape PDF
- **Data Table → CSV** — full unpaginated dataset with all columns

---

## 🗂 Project Structure

```
src/
├── types/index.ts          # TypeScript interfaces, constants
├── data/mockData.ts         # ~50,000+ generated NSSO-style records
├── api/dataService.ts       # Filter, aggregate, query functions
├── utils/exportUtils.ts     # PNG / PDF / CSV export
└── components/
    ├── Dashboard.tsx         # Main layout & state management
    ├── Header.tsx            # Title bar + export menu
    ├── FilterPanel.tsx       # Filter dropdowns
    ├── KPICards.tsx          # 10 animated KPI tiles
    ├── TrendsChart.tsx       # Multi-line time series
    ├── StateEstablishmentsCharts.tsx  # Stacked bar (abs + %)
    ├── StateComparisonChart.tsx       # Rural/Urban comparison
    ├── SectorRuralUrbanChart.tsx      # Category-wise bar chart
    ├── WorkforceComposition.tsx       # 3 donut charts
    ├── EconomicIndicatorsChart.tsx    # Mixed bar + line
    ├── BubbleChart.tsx               # Scatter/bubble chart
    └── DataTable.tsx                 # Paginated data table
```

---

## 📦 Technology Stack

| Layer | Library |
|-------|---------|
| UI Framework | React 18 + TypeScript |
| Styling | TailwindCSS 3 |
| Charts | Apache ECharts 5 + echarts-for-react |
| Icons | Lucide React |
| Export | html2canvas + jsPDF |
| Build Tool | Vite 5 |
| Fonts | IBM Plex Sans + IBM Plex Mono |

---

## 📋 Data Specification

Mock data covers:
- **36 States/UTs** (including All India)
- **3 Years** × **4 Quarters** = 12 time periods (2021–2023)
- **3 Sectors**: Rural, Urban, Combined
- **7 Activity Categories**: All + 6 broad categories
- **17 indicators per record**
- Total: ~90,000+ data records

Data simulates NSSO Annual Survey of Unincorporated Sector Enterprises (ASUSE) patterns with realistic base values calibrated to published Q4 2023 figures.

---

## 📝 Notes
- `p.p` = Percentage Point change
- `GVA` = Gross Value Added
- `HWE` = Household Worker Equivalent
- All monetary values in Indian Rupees (₹)
