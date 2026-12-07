import { useMemo, useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { CURRENCIES, type CurrencyCode } from '../config/siteConfig';
import {
  CALCULATOR_ASSUMPTIONS,
  CALCULATOR_REGIONS,
  calculateSolarEstimate,
  formatCurrencyAmount,
  type CalculatorCustomerType,
} from '../utils/solarCalculator';
import { trackCalculatorInteraction } from '../utils/analytics';
import { Link } from './RouterContext';

interface SolarCalculatorProps {
  compact?: boolean;
}

const CUSTOMER_SEGMENTS: { value: CalculatorCustomerType; label: string; defaultBillInr: number; defaultRoof: number }[] = [
  { value: 'residential', label: 'Residential', defaultBillInr: 6500, defaultRoof: 700 },
  { value: 'commercial', label: 'Commercial', defaultBillInr: 85000, defaultRoof: 4500 },
  { value: 'industrial', label: 'Industrial', defaultBillInr: 350000, defaultRoof: 18000 },
];

export function SolarCalculator({ compact = false }: SolarCalculatorProps) {
  const [customerType, setCustomerType] = useState<CalculatorCustomerType>('residential');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [monthlyBill, setMonthlyBill] = useState<number>(6500);
  const [tariffPerUnit, setTariffPerUnit] = useState<number>(8.5);
  const [locationRegion, setLocationRegion] = useState<string>(CALCULATOR_REGIONS[1]);
  const [rooftopAreaSqFt, setRooftopAreaSqFt] = useState<number>(700);
  const [showAssumptions, setShowAssumptions] = useState<boolean>(false);

  const handleSegmentChange = (nextType: CalculatorCustomerType) => {
    setCustomerType(nextType);
    const segment = CUSTOMER_SEGMENTS.find((s) => s.value === nextType);
    const rate = CURRENCIES[currency].rateFromInr;
    if (segment) {
      setMonthlyBill(Math.round(segment.defaultBillInr * rate));
      setRooftopAreaSqFt(segment.defaultRoof);
      setTariffPerUnit(Number((CALCULATOR_ASSUMPTIONS.defaultTariffInr[nextType] * rate).toFixed(2)));
    }
  };

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    const prevRate = CURRENCIES[currency].rateFromInr;
    const nextRate = CURRENCIES[nextCurrency].rateFromInr;
    const ratio = nextRate / prevRate;
    setCurrency(nextCurrency);
    setMonthlyBill(Math.max(10, Math.round(monthlyBill * ratio)));
    setTariffPerUnit(Math.max(0.05, Number((tariffPerUnit * ratio).toFixed(2))));
    if (nextCurrency !== 'INR') {
      setLocationRegion('International (Standard Baseline)');
    } else if (locationRegion === 'International (Standard Baseline)') {
      setLocationRegion(CALCULATOR_REGIONS[1]);
    }
  };

  const result = useMemo(
    () =>
      calculateSolarEstimate({
        monthlyBill,
        tariffPerUnit,
        locationRegion,
        rooftopAreaSqFt,
        customerType,
        currency,
      }),
    [monthlyBill, tariffPerUnit, locationRegion, rooftopAreaSqFt, customerType, currency]
  );

  const currencyInfo = CURRENCIES[currency];

  return (
    <div className="bg-white border border-[#202720]/12" data-testid="solar-savings-calculator">
      {/* Top Bar: Customer Type Tabs & Currency Switcher */}
      <div className="px-6 sm:px-8 py-5 bg-[#F8F7F2] border-b border-[#202720]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Customer Category"
          className="inline-flex items-center bg-white border border-[#202720]/12 p-1 self-start"
        >
          {CUSTOMER_SEGMENTS.map((seg) => (
            <button
              key={seg.value}
              type="button"
              onClick={() => handleSegmentChange(seg.value)}
              aria-pressed={customerType === seg.value}
              className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                customerType === seg.value
                  ? 'bg-[#14532D] text-white'
                  : 'text-[#525B52] hover:text-[#202720]'
              }`}
            >
              {seg.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="calc-currency" className="text-xs font-medium text-[#525B52] whitespace-nowrap">
            Currency
          </label>
          <select
            id="calc-currency"
            value={currency}
            onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
            className="text-xs sm:text-sm bg-white border border-[#202720]/15 px-3 py-2 text-[#202720] focus:border-[#14532D]"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Inputs Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#202720]/10">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-bill" className="text-sm font-medium text-[#202720]">
                Average Monthly Electricity Bill ({currencyInfo.code})
              </label>
              <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#14532D] tabular-nums">
                {formatCurrencyAmount(monthlyBill, currency)}
              </span>
            </div>
            <input
              id="calc-bill"
              type="number"
              min={1}
              step={currency === 'INR' ? 500 : 10}
              value={monthlyBill}
              onChange={(e) => {
                const val = Math.max(0, Number(e.target.value) || 0);
                setMonthlyBill(val);
                trackCalculatorInteraction(customerType, result.recommendedCapacityKw);
              }}
              className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720] font-[family-name:var(--font-mono)] tabular-nums"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="calc-tariff" className="block text-sm font-medium text-[#202720] mb-2">
                Electricity Tariff ({currencyInfo.symbol}/kWh)
              </label>
              <input
                id="calc-tariff"
                type="number"
                min={0.05}
                step={0.1}
                value={tariffPerUnit}
                onChange={(e) => setTariffPerUnit(Math.max(0.05, Number(e.target.value) || 0.05))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720] font-[family-name:var(--font-mono)] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="calc-roof" className="block text-sm font-medium text-[#202720] mb-2">
                Available Rooftop Area (sq. ft.)
              </label>
              <input
                id="calc-roof"
                type="number"
                min={100}
                step={50}
                value={rooftopAreaSqFt}
                onChange={(e) => setRooftopAreaSqFt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720] font-[family-name:var(--font-mono)] tabular-nums"
              />
            </div>
          </div>

          <div>
            <label htmlFor="calc-region" className="block text-sm font-medium text-[#202720] mb-2">
              Location / Solar Irradiance Region
            </label>
            <select
              id="calc-region"
              value={locationRegion}
              onChange={(e) => setLocationRegion(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#202720]/15 bg-white text-[#202720]"
            >
              {CALCULATOR_REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          {result.isRoofConstrained && (
            <div className="p-4 bg-[#F8F7F2] border border-[#C6A15B]/40 text-xs leading-relaxed text-[#202720]">
              <strong className="font-semibold text-[#14532D]">Roof-Area Note:</strong> Based on your electricity bill,{' '}
              <span className="font-[family-name:var(--font-mono)] tabular-nums">{result.billBasedCapacityKw} kW</span>{' '}
              would offset ~90% of usage, while your entered rooftop area supports approximately{' '}
              <span className="font-[family-name:var(--font-mono)] tabular-nums">{result.roofLimitedCapacityKw} kW</span>.
              Estimates below reflect your available roof capacity.
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowAssumptions((prev) => !prev)}
              aria-expanded={showAssumptions}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#14532D] hover:underline underline-offset-4 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showAssumptions ? 'Hide' : 'View'} Configurable Calculation Assumptions</span>
            </button>

            {showAssumptions && (
              <dl className="mt-3 p-4 bg-[#F8F7F2] border border-[#202720]/10 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#525B52]">Indicative Daily Yield</dt>
                  <dd className="font-[family-name:var(--font-mono)] font-medium text-[#202720] tabular-nums">
                    {result.assumptionsUsed.dailyUnitsPerKw} kWh / kW / day
                  </dd>
                </div>
                <div>
                  <dt className="text-[#525B52]">Shadow-Free Area Factor</dt>
                  <dd className="font-[family-name:var(--font-mono)] font-medium text-[#202720] tabular-nums">
                    {result.assumptionsUsed.sqFtPerKw} sq. ft. / kW
                  </dd>
                </div>
                <div>
                  <dt className="text-[#525B52]">Indicative Base Cost (INR)</dt>
                  <dd className="font-[family-name:var(--font-mono)] font-medium text-[#202720] tabular-nums">
                    ₹{result.assumptionsUsed.costPerKwMinInr.toLocaleString('en-IN')} – ₹
                    {result.assumptionsUsed.costPerKwMaxInr.toLocaleString('en-IN')} / kW
                  </dd>
                </div>
                <div>
                  <dt className="text-[#525B52]">Grid CO₂ Factor</dt>
                  <dd className="font-[family-name:var(--font-mono)] font-medium text-[#202720] tabular-nums">
                    {result.assumptionsUsed.gridEmissionFactorKgPerKwh} kg / kWh
                  </dd>
                </div>
              </dl>
            )}
          </div>
        </div>

        {/* Outputs Column */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F8F7F2]/60 flex flex-col justify-between space-y-6">
          <div>
            <p className="text-xs font-medium text-[#C6A15B] mb-2">Indicative System Assessment</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="pb-4 border-b border-[#202720]/10">
                <p className="text-xs text-[#525B52] mb-1">Estimated Suitable Capacity</p>
                <p
                  data-testid="calc-output-capacity"
                  className="font-[family-name:var(--font-mono)] text-3xl font-medium text-[#14532D] tabular-nums"
                >
                  {result.recommendedCapacityKw} kW
                </p>
                <p className="text-xs text-[#525B52] mt-1 tabular-nums">
                  Requires ~{result.estimatedRequiredAreaSqFt.toLocaleString('en-IN')} sq. ft. shadow-free area
                </p>
              </div>

              <div className="pb-4 border-b border-[#202720]/10">
                <p className="text-xs text-[#525B52] mb-1">Estimated Monthly Generation</p>
                <p
                  data-testid="calc-output-generation"
                  className="font-[family-name:var(--font-mono)] text-3xl font-medium text-[#202720] tabular-nums"
                >
                  {result.estimatedMonthlyGenerationKwh.toLocaleString('en-IN')} <span className="text-base">kWh</span>
                </p>
                <p className="text-xs text-[#525B52] mt-1 tabular-nums">
                  ~{result.estimatedAnnualGenerationKwh.toLocaleString('en-IN')} units / year
                </p>
              </div>

              <div className="pb-4 border-b border-[#202720]/10">
                <p className="text-xs text-[#525B52] mb-1">Estimated Electricity Savings</p>
                <p
                  data-testid="calc-output-savings"
                  className="font-[family-name:var(--font-mono)] text-2xl font-medium text-[#14532D] tabular-nums"
                >
                  {formatCurrencyAmount(result.estimatedMonthlySavings, currency)}
                  <span className="text-xs font-sans text-[#525B52]"> / mo</span>
                </p>
                <p className="text-xs text-[#525B52] mt-1 tabular-nums">
                  ~{formatCurrencyAmount(result.estimatedAnnualSavings, currency)} / year
                </p>
              </div>

              <div className="pb-4 border-b border-[#202720]/10">
                <p className="text-xs text-[#525B52] mb-1">Estimated Payback Period</p>
                <p
                  data-testid="calc-output-payback"
                  className="font-[family-name:var(--font-mono)] text-2xl font-medium text-[#202720] tabular-nums"
                >
                  {result.estimatedPaybackYearsMin} – {result.estimatedPaybackYearsMax}{' '}
                  <span className="text-sm font-sans text-[#525B52]">years</span>
                </p>
                <p className="text-xs text-[#525B52] mt-1 tabular-nums">
                  Est. {result.estimatedAnnualCo2OffsetTonnes} tonnes CO₂ offset / yr
                </p>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <p className="text-xs text-[#525B52] mb-1">Indicative Turnkey Installation Investment (Pre-Subsidy)</p>
              <p
                data-testid="calc-output-cost"
                className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-medium text-[#202720] tabular-nums"
              >
                {formatCurrencyAmount(result.indicativeCostMin, currency)} –{' '}
                {formatCurrencyAmount(result.indicativeCostMax, currency)}
              </p>
              {customerType === 'residential' && currency === 'INR' && (
                <p className="text-xs text-[#14532D] mt-1.5">
                  Eligible Indian residential grid-connected installations may evaluate PM Surya Ghar central subsidy separately on{' '}
                  <Link to="/services/government-subsidy" className="underline underline-offset-2">
                    our Subsidy Assistance page
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#202720]/10">
            <p className="text-xs leading-relaxed text-[#525B52]">
              <strong className="font-semibold text-[#202720]">Indicative Estimate Only:</strong> All figures above are
              preliminary planning estimates using configurable baseline assumptions and are not a binding quotation or
              guaranteed energy yield. Final sizing, pricing, and savings depend on site shadow analysis, roof structure,
              selected components, and local DISCOM rules.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/contact?mode=quotation&service=${encodeURIComponent(
                  customerType === 'residential'
                    ? 'Residential Solar Solutions'
                    : customerType === 'commercial'
                      ? 'Commercial Solar Solutions'
                      : 'Industrial Solar Solutions'
                )}&bill=${encodeURIComponent(formatCurrencyAmount(monthlyBill, currency))}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors whitespace-nowrap"
              >
                <span>Request Site-Specific Quotation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {compact && (
                <Link
                  to="/calculator"
                  className="text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Open Full Calculator Page
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
