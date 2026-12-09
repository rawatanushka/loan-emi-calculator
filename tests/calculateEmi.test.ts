/**
 * Unit tests for {@link calculateEmi}.
 *
 * @module tests/calculateEmi
 */

import { describe, expect, it } from 'vitest';
import { calculateEmi } from '../src/utils/calculateEmi';

describe('calculateEmi', () => {
  it('calculates standard EMI accurately', () => {
    const result = calculateEmi({
      principal: 1000000,
      annualInterestRate: 8.5,
      tenureYears: 20,
    });

    expect(result.monthlyEmi).toBeCloseTo(8678.23, 2);
    expect(result.tenureMonths).toBe(240);
    expect(result.totalPayment).toBeCloseTo(2082775.76, 1);
    expect(result.totalInterest).toBeCloseTo(1082775.76, 1);
  });

  it('handles 0% interest rate correctly', () => {
    const result = calculateEmi({
      principal: 120000,
      annualInterestRate: 0,
      tenureYears: 2,
    });

    expect(result.monthlyEmi).toBe(5000);
    expect(result.totalPayment).toBe(120000);
    expect(result.totalInterest).toBe(0);
  });

  it('returns zeroed values for non-positive principal or tenure', () => {
    const result = calculateEmi({
      principal: 0,
      annualInterestRate: 8.5,
      tenureYears: 10,
    });

    expect(result.monthlyEmi).toBe(0);
    expect(result.totalPayment).toBe(0);
    expect(result.totalInterest).toBe(0);
  });
});
