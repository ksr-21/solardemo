import { CURRENCIES, type CurrencyCode } from '../config/siteConfig';

export type CalculatorCustomerType = 'residential' | 'commercial' | 'industrial';

export interface SolarCalculatorInput {
  /** Monthly electricity bill in selected currency (default INR) */
  monthlyBill: number;
  /** Electricity tariff per kWh (unit) in selected currency */
  tariffPerUnit: number;
  /** Region / location key affecting indicative daily solar generation */
  locationRegion: string;
  /** Shadow-free rooftop area in square feet */
  rooftopAreaSqFt: number;
  /** Customer category affecting indicative system cost per kW */
  customerType: CalculatorCustomerType;
  /** Currency code for inputs and outputs */
  currency: CurrencyCode;
}

export interface SolarCalculatorOutput {
  recommendedCapacityKw: number;
  billBasedCapacityKw: number;
  roofLimitedCapacityKw: number;
  isRoofConstrained: boolean;
  estimatedMonthlyGenerationKwh: number;
  estimatedAnnualGenerationKwh: number;
  estimatedMonthlySavings: number;
  estimatedAnnualSavings: number;
  indicativeCostMin: number;
  indicativeCostMax: number;
  indicativeCostMid: number;
  estimatedPaybackYearsMin: number;
  estimatedPaybackYearsMax: number;
  estimatedRequiredAreaSqFt: number;
  estimatedAnnualCo2OffsetTonnes: number;
  currency: CurrencyCode;
  assumptionsUsed: {
    dailyUnitsPerKw: number;
    sqFtPerKw: number;
    costPerKwMinInr: number;
    costPerKwMaxInr: number;
    gridEmissionFactorKgPerKwh: number;
  };
}

/**
 * Configurable indicative assumptions for Indian solar radiation & project economics.
 * All values are planning approximations and must be validated with a physical site survey.
 */
export const CALCULATOR_ASSUMPTIONS = {
  /** Shadow-free area needed per 1 kW of rooftop solar (sq. ft.) */
  sqFtPerKw: 90,
  /** Average monthly days used for generation calculation */
  daysPerMonth: 30,
  /** Approximate CO2 emission factor (kg CO2 per kWh) for indicative environmental context */
  gridEmissionFactorKgPerKwh: 0.71,
  /** Regional indicative average daily generation per kW (kWh/kW/day) */
  regionDailyYieldKwhPerKw: {
    'Rajasthan / Gujarat (High Irradiance)': 4.5,
    'Maharashtra / Madhya Pradesh / Telangana': 4.2,
    'Karnataka / Tamil Nadu / Andhra Pradesh': 4.2,
    'Delhi NCR / Punjab / Haryana / UP': 4.0,
    'Kerala / Coastal & Eastern States': 3.8,
    'Hill States / Northeast India': 3.5,
    'International (Standard Baseline)': 4.1,
  } as Record<string, number>,
  /** Indicative turnkey cost range per kW in INR (before any applicable subsidy; varies by brand & structure) */
  indicativeCostPerKwInr: {
    residential: { min: 55000, max: 72000 },
    commercial: { min: 45000, max: 58000 },
    industrial: { min: 38000, max: 50000 },
  } as Record<CalculatorCustomerType, { min: number; max: number }>,
  /** Default indicative electricity tariff in INR/kWh by segment */
  defaultTariffInr: {
    residential: 8.5,
    commercial: 11.5,
    industrial: 9.5,
  } as Record<CalculatorCustomerType, number>,
};

export const CALCULATOR_REGIONS = Object.keys(CALCULATOR_ASSUMPTIONS.regionDailyYieldKwhPerKw);

export function roundTo(value: number, decimals = 1): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Computes indicative solar capacity, generation, savings, cost range, and payback period.
 */
export function calculateSolarEstimate(input: SolarCalculatorInput): SolarCalculatorOutput {
  const currencyConfig = CURRENCIES[input.currency] ?? CURRENCIES.INR;
  const rate = currencyConfig.rateFromInr;

  const safeMonthlyBill = Math.max(0, Number.isFinite(input.monthlyBill) ? input.monthlyBill : 0);
  const safeTariff = Math.max(0.01, Number.isFinite(input.tariffPerUnit) ? input.tariffPerUnit : 1);
  const safeRoofArea = Math.max(0, Number.isFinite(input.rooftopAreaSqFt) ? input.rooftopAreaSqFt : 0);

  const dailyUnitsPerKw =
    CALCULATOR_ASSUMPTIONS.regionDailyYieldKwhPerKw[input.locationRegion] ?? 4.1;
  const monthlyUnitsPerKw = dailyUnitsPerKw * CALCULATOR_ASSUMPTIONS.daysPerMonth;

  // Monthly units consumed based on bill and tariff
  const estimatedMonthlyConsumptionKwh = safeMonthlyBill / safeTariff;

  // Capacity needed to offset ~90% of monthly energy consumption (accounting for fixed utility charges)
  const rawBillBasedKw = (estimatedMonthlyConsumptionKwh * 0.9) / monthlyUnitsPerKw;
  const billBasedCapacityKw = Math.max(1, roundTo(rawBillBasedKw, 1));

  // Maximum capacity allowed by available shadow-free rooftop area
  const roofLimitedCapacityKw =
    safeRoofArea >= CALCULATOR_ASSUMPTIONS.sqFtPerKw
      ? roundTo(safeRoofArea / CALCULATOR_ASSUMPTIONS.sqFtPerKw, 1)
      : 0;

  const isRoofConstrained = roofLimitedCapacityKw > 0 && roofLimitedCapacityKw < billBasedCapacityKw;
  const recommendedCapacityKw =
    roofLimitedCapacityKw > 0
      ? Math.max(1, Math.min(billBasedCapacityKw, roofLimitedCapacityKw))
      : billBasedCapacityKw;

  const estimatedMonthlyGenerationKwh = Math.round(recommendedCapacityKw * monthlyUnitsPerKw);
  const estimatedAnnualGenerationKwh = estimatedMonthlyGenerationKwh * 12;

  // Savings capped conservatively at 95% of monthly bill (fixed meter charges remain)
  const rawMonthlySavings = estimatedMonthlyGenerationKwh * safeTariff;
  const estimatedMonthlySavings = Math.round(
    safeMonthlyBill > 0 ? Math.min(rawMonthlySavings, safeMonthlyBill * 0.95) : rawMonthlySavings
  );
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;

  // Indicative cost range in INR converted to active currency
  const costSlabInr =
    CALCULATOR_ASSUMPTIONS.indicativeCostPerKwInr[input.customerType] ??
    CALCULATOR_ASSUMPTIONS.indicativeCostPerKwInr.residential;

  // Slight scale efficiency discount for larger installations (> 50 kW)
  const scaleMultiplier = recommendedCapacityKw >= 100 ? 0.9 : recommendedCapacityKw >= 25 ? 0.95 : 1;

  const indicativeCostMin = Math.round(recommendedCapacityKw * costSlabInr.min * scaleMultiplier * rate);
  const indicativeCostMax = Math.round(recommendedCapacityKw * costSlabInr.max * scaleMultiplier * rate);
  const indicativeCostMid = Math.round((indicativeCostMin + indicativeCostMax) / 2);

  const estimatedPaybackYearsMin =
    estimatedAnnualSavings > 0 ? roundTo(indicativeCostMin / estimatedAnnualSavings, 1) : 0;
  const estimatedPaybackYearsMax =
    estimatedAnnualSavings > 0 ? roundTo(indicativeCostMax / estimatedAnnualSavings, 1) : 0;

  const estimatedRequiredAreaSqFt = Math.round(
    recommendedCapacityKw * CALCULATOR_ASSUMPTIONS.sqFtPerKw
  );
  const estimatedAnnualCo2OffsetTonnes = roundTo(
    (estimatedAnnualGenerationKwh * CALCULATOR_ASSUMPTIONS.gridEmissionFactorKgPerKwh) / 1000,
    2
  );

  return {
    recommendedCapacityKw,
    billBasedCapacityKw,
    roofLimitedCapacityKw,
    isRoofConstrained,
    estimatedMonthlyGenerationKwh,
    estimatedAnnualGenerationKwh,
    estimatedMonthlySavings,
    estimatedAnnualSavings,
    indicativeCostMin,
    indicativeCostMax,
    indicativeCostMid,
    estimatedPaybackYearsMin,
    estimatedPaybackYearsMax,
    estimatedRequiredAreaSqFt,
    estimatedAnnualCo2OffsetTonnes,
    currency: input.currency,
    assumptionsUsed: {
      dailyUnitsPerKw,
      sqFtPerKw: CALCULATOR_ASSUMPTIONS.sqFtPerKw,
      costPerKwMinInr: costSlabInr.min,
      costPerKwMaxInr: costSlabInr.max,
      gridEmissionFactorKgPerKwh: CALCULATOR_ASSUMPTIONS.gridEmissionFactorKgPerKwh,
    },
  };
}

export function formatCurrencyAmount(amount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency] ?? CURRENCIES.INR;
  try {
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.code,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${cfg.symbol}${Math.round(amount).toLocaleString('en-IN')}`;
  }
}
