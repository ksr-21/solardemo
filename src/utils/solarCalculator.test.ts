import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CALCULATOR_REGIONS,
  calculateSolarEstimate,
  formatCurrencyAmount,
} from './solarCalculator';

test('calculates residential solar estimate with reasonable Indian defaults', () => {
  const result = calculateSolarEstimate({
    monthlyBill: 6000,
    tariffPerUnit: 8.5,
    locationRegion: CALCULATOR_REGIONS[0],
    rooftopAreaSqFt: 800,
    customerType: 'residential',
    currency: 'INR',
  });

  assert.ok(result.recommendedCapacityKw >= 4 && result.recommendedCapacityKw <= 6);
  assert.ok(result.estimatedMonthlyGenerationKwh > 500);
  assert.ok(result.estimatedMonthlySavings > 0 && result.estimatedMonthlySavings <= 6000);
  assert.ok(result.indicativeCostMin > 0 && result.indicativeCostMax > result.indicativeCostMin);
  assert.ok(result.estimatedPaybackYearsMin > 0 && result.estimatedPaybackYearsMax >= result.estimatedPaybackYearsMin);
  assert.equal(result.isRoofConstrained, false);
});

test('respects rooftop area constraint when roof is smaller than bill requirement', () => {
  const result = calculateSolarEstimate({
    monthlyBill: 25000,
    tariffPerUnit: 8.5,
    locationRegion: CALCULATOR_REGIONS[1],
    rooftopAreaSqFt: 270, // ~3 kW max
    customerType: 'residential',
    currency: 'INR',
  });

  assert.equal(result.isRoofConstrained, true);
  assert.equal(result.recommendedCapacityKw, 3);
  assert.ok(result.billBasedCapacityKw > result.recommendedCapacityKw);
});

test('converts indicative investment cleanly to international currencies (USD)', () => {
  const inrResult = calculateSolarEstimate({
    monthlyBill: 50000,
    tariffPerUnit: 11.5,
    locationRegion: CALCULATOR_REGIONS[1],
    rooftopAreaSqFt: 5000,
    customerType: 'commercial',
    currency: 'INR',
  });

  const usdResult = calculateSolarEstimate({
    monthlyBill: 600,
    tariffPerUnit: 0.14,
    locationRegion: 'International (Standard Baseline)',
    rooftopAreaSqFt: 5000,
    customerType: 'commercial',
    currency: 'USD',
  });

  assert.equal(usdResult.currency, 'USD');
  assert.ok(usdResult.indicativeCostMin < inrResult.indicativeCostMin);
  assert.ok(formatCurrencyAmount(usdResult.indicativeCostMin, 'USD').includes('$'));
  assert.ok(formatCurrencyAmount(inrResult.indicativeCostMin, 'INR').includes('₹'));
});
