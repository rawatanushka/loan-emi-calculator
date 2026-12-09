/**
 * Pure Equated Monthly Installment (EMI) calculation utility.
 *
 * @module utils/calculateEmi
 */

import { EmiResultData, LoanInput } from '../types/loan';

/**
 * Rounds a numeric value to two decimal places without intermediate string allocation.
 *
 * @param value - Finite numeric value to round.
 * @returns Value rounded to two decimal places.
 */
function roundToTwoDecimals(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Calculates the Equated Monthly Installment (EMI) and full repayment breakdown
 * for a fixed-rate amortizing loan.
 *
 * @remarks
 * Implemented as a pure, React-independent function so it can be reused across
 * UI components, unit tests, or backend services. Uses `Math.expm1` and
 * `Math.log1p` for numerically stable growth-factor evaluation at small interest
 * rates, and handles a `0%` interest rate as straight-line division (`P / n`).
 * Non-positive principal/tenure or negative interest rates return zeroed figures.
 *
 * @param input - Validated numeric loan parameters.
 * @returns Computed EMI, total payment, total interest, principal, and tenure in months.
 *
 * @example
 * ```ts
 * const result = calculateEmi({
 *   principal: 1_000_000,
 *   annualInterestRate: 8.5,
 *   tenureYears: 20,
 * });
 * // result.monthlyEmi === 8678.23
 * ```
 */
export function calculateEmi({
  principal,
  annualInterestRate,
  tenureYears,
}: LoanInput): EmiResultData {
  const tenureMonths = Math.round(tenureYears * 12);

  if (principal <= 0 || tenureMonths <= 0 || annualInterestRate < 0) {
    return {
      monthlyEmi: 0,
      totalPayment: 0,
      totalInterest: 0,
      principalAmount: Math.max(0, principal),
      tenureMonths: Math.max(0, tenureMonths),
    };
  }

  let monthlyEmi = 0;

  if (annualInterestRate === 0) {
    monthlyEmi = principal / tenureMonths;
  } else {
    const monthlyRate = annualInterestRate / 12 / 100;
    const compoundGrowthMinusOne = Math.expm1(
      tenureMonths * Math.log1p(monthlyRate)
    );
    monthlyEmi =
      (principal * monthlyRate * (1 + compoundGrowthMinusOne)) /
      compoundGrowthMinusOne;
  }

  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = Math.max(0, totalPayment - principal);

  return {
    monthlyEmi: roundToTwoDecimals(monthlyEmi),
    totalPayment: roundToTwoDecimals(totalPayment),
    totalInterest: roundToTwoDecimals(totalInterest),
    principalAmount: roundToTwoDecimals(principal),
    tenureMonths,
  };
}
