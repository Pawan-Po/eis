import type { ChartConfig } from "@/components/ui/chart"

export const userRoles = ['Data Focal', 'System Admin', 'Analyst', 'Director/Executive'];

export const energyTypes = ['Electricity', 'Solar', 'Fuelwood', 'POL', 'Biomass', 'Coal', 'Wind'];

export const systemStatuses = [
    { name: 'MAS', status: 'online', lastSync: '2 minutes ago' },
    { name: 'FIRMS', status: 'online', lastSync: '5 minutes ago' },
    { name: 'IIS', status: 'error', lastSync: '1 hour ago' },
    { name: 'OFS', status: 'offline', lastSync: '3 days ago' },
    { name: 'eRALIS', status: 'online', lastSync: '15 minutes ago' },
];

export const masterData = [
    { id: 'en-01', type: 'Energy Type', name: 'Electricity', unit: 'kWh', validation: 'IsNumeric' },
    { id: 'en-02', type: 'Energy Type', name: 'Solar', unit: 'kWh', validation: 'IsNumeric' },
    { id: 'en-03', type: 'Energy Type', name: 'Fuelwood', unit: 'Ton', validation: 'IsNumeric' },
    { id: 'en-04', type: 'Energy Type', name: 'POL', unit: 'Litre', validation: 'IsNumeric' },
    { id: 'en-05', type: 'Validation Rule', name: 'IsNumeric', description: 'Checks if value is a number', rule: '/^\\d+$/' },
    { id: 'en-06', type: 'Validation Rule', name: 'NotEmpty', description: 'Checks if value is not empty', rule: '/\\S+/' },
];

export const users = [
  { id: 'usr-001', name: 'Tashi Wangchuk', email: 'tashi.w@gov.bt', role: 'System Admin', status: 'Active' },
  { id: 'usr-002', name: 'Pema Dorji', email: 'pema.d@gov.bt', role: 'Analyst', status: 'Active' },
  { id: 'usr-003', name: 'Sonam Lhamo', email: 'sonam.l@gov.bt', role: 'Data Focal', status: 'Active' },
  { id: 'usr-004', name: 'Kinley Tshering', email: 'kinley.t@gov.bt', role: 'Director/Executive', status: 'Active' },
  { id: 'usr-005', name: 'Dechen Wangmo', email: 'dechen.w@gov.bt', role: 'Data Focal', status: 'Inactive' },
];

export const energyConsumptionData = [
    { month: 'Jan', electricity: 4000, solar: 2400, fuelwood: 2400 },
    { month: 'Feb', electricity: 3000, solar: 1398, fuelwood: 2210 },
    { month: 'Mar', electricity: 2000, solar: 9800, fuelwood: 2290 },
    { month: 'Apr', electricity: 2780, solar: 3908, fuelwood: 2000 },
    { month: 'May', electricity: 1890, solar: 4800, fuelwood: 2181 },
    { month: 'Jun', electricity: 2390, solar: 3800, fuelwood: 2500 },
    { month: 'Jul', electricity: 3490, solar: 4300, fuelwood: 2100 },
];
  
export const energyChartConfig = {
    electricity: { label: "Electricity", color: "hsl(var(--chart-1))" },
    solar: { label: "Solar", color: "hsl(var(--chart-2))" },
    fuelwood: { label: "Fuelwood", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig

export const ghgEmissionsData = [
    { year: 2018, emissions: 320 },
    { year: 2019, emissions: 340 },
    { year: 2020, emissions: 280 },
    { year: 2021, emissions: 390 },
    { year: 2022, emissions: 410 },
    { year: 2023, emissions: 450 },
];

export const ghgChartConfig = {
    emissions: { label: "CO2eq (kt)", color: "hsl(var(--chart-1))" },
} satisfies ChartConfig

export const dataQualityStats = [
    { name: 'Completeness', value: 92, metric: '%' },
    { name: 'Accuracy', value: 85, metric: '%' },
    { name: 'Timeliness', value: 95, metric: '%' },
    { name: 'Anomalies', value: 12, metric: 'issues' },
];

export const anomalyData = [
    { id: 'ANM-012', type: 'Outlier', severity: 'High', details: 'Electricity consumption spike in Thimphu', reported: '2 days ago' },
    { id: 'ANM-013', type: 'Missing Data', severity: 'Medium', details: 'Fuelwood data for Paro missing for Q2', reported: '5 days ago' },
    { id: 'ANM-014', type: 'Inconsistent Unit', severity: 'Low', details: 'Solar data in "MWh" instead of "kWh"', reported: '1 week ago' },
];
