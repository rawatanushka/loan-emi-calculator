/**
 * Input constraints and validation logic for the loan EMI form.
 *
 * @module utils/validation
 */

import {
  LoanFormField,
  LoanFormValues,
  LoanValidationErrors,
  LoanValidationResult,
} from '../types/loan';

/**
 * Inclusive minimum and maximum bounds enforced for loan form inputs.
 */
export const LOAN_CONSTRAINTS = {
  /** Minimum permitted loan principal in INR. */
  MIN_PRINCIPAL: 1000,
  /** Maximum permitted loan principal in INR. */
  MAX_PRINCIPAL: 100_000_000,
  /** Minimum permitted annual interest rate percentage. */
  MIN_ANNUAL_INTEREST_RATE: 0,
  /** Maximum permitted annual interest rate percentage. */
  MAX_ANNUAL_INTEREST_RATE: 50,
  /** Minimum permitted loan tenure in years. */
  MIN_TENURE_YEARS: 1,
  /** Maximum permitted loan tenure in years. */
  MAX_TENURE_YEARS: 40,
} as const;

/** Pre-formatted minimum loan principal string for validation messages. */
const FORMATTED_MIN_PRINCIPAL =
  LOAN_CONSTRAINTS.MIN_PRINCIPAL.toLocaleString('en-IN');

/** Pre-formatted maximum loan principal string for validation messages. */
const FORMATTED_MAX_PRINCIPAL =
  LOAN_CONSTRAINTS.MAX_PRINCIPAL.toLocaleString('en-IN');

/**
 * Validation rule descriptor for a numeric loan form field.
 */
interface FieldValidationRule {
  /** Minimum inclusive allowed value. */
  min: number;
  /** Maximum inclusive allowed value. */
  max: number;
  /** Error message returned when the raw input is empty or non-finite. */
  invalidNumberMessage: string;
  /** Error message returned when the parsed number falls outside `[min, max]`. */
  outOfRangeMessage: string;
}

/**
 * Validation rules mapped by {@link LoanFormField}.
 */
const FIELD_VALIDATION_RULES: Record<LoanFormField, FieldValidationRule> = {
  principal: {
    min: LOAN_CONSTRAINTS.MIN_PRINCIPAL,
    max: LOAN_CONSTRAINTS.MAX_PRINCIPAL,
    invalidNumberMessage: 'Please enter a valid loan amount.',
    outOfRangeMessage: `Loan amount must be between ₹${FORMATTED_MIN_PRINCIPAL} and ₹${FORMATTED_MAX_PRINCIPAL}.`,
  },
  annualInterestRate: {
    min: LOAN_CONSTRAINTS.MIN_ANNUAL_INTEREST_RATE,
    max: LOAN_CONSTRAINTS.MAX_ANNUAL_INTEREST_RATE,
    invalidNumberMessage: 'Please enter a valid annual interest rate.',
    outOfRangeMessage: `Interest rate must be between ${LOAN_CONSTRAINTS.MIN_ANNUAL_INTEREST_RATE}% and ${LOAN_CONSTRAINTS.MAX_ANNUAL_INTEREST_RATE}%.`,
  },
  tenureYears: {
    min: LOAN_CONSTRAINTS.MIN_TENURE_YEARS,
    max: LOAN_CONSTRAINTS.MAX_TENURE_YEARS,
    invalidNumberMessage: 'Please enter a valid loan tenure in years.',
    outOfRangeMessage: `Tenure must be between ${LOAN_CONSTRAINTS.MIN_TENURE_YEARS} and ${LOAN_CONSTRAINTS.MAX_TENURE_YEARS} years.`,
  },
};

/**
 * Parses and validates a single raw loan form field against its rule.
 *
 * @param field - Target loan form field name.
 * @param rawValue - Raw string input value.
 * @returns Parsed finite number and optional validation error message.
 */
export function validateLoanField(
  field: LoanFormField,
  rawValue: string
): { value: number; error?: string } {
  const rule = FIELD_VALIDATION_RULES[field];
  const parsedValue = Number(rawValue);

  if (!rawValue.trim() || !Number.isFinite(parsedValue)) {
    return { value: parsedValue, error: rule.invalidNumberMessage };
  }

  if (parsedValue < rule.min || parsedValue > rule.max) {
    return { value: parsedValue, error: rule.outOfRangeMessage };
  }

  return { value: parsedValue };
}

/**
 * Validates raw string values from the loan form against {@link LOAN_CONSTRAINTS}
 * and parses them into numeric {@link LoanInput} values when valid.
 *
 * @param values - Current string values from each loan form field.
 * @returns Validation status, field-level error messages, and parsed numeric input if valid.
 */
export function validateLoanForm(values: LoanFormValues): LoanValidationResult {
  const errors: LoanValidationErrors = {};

  const principalResult = validateLoanField('principal', values.principal);
  if (principalResult.error) {
    errors.principal = principalResult.error;
  }

  const rateResult = validateLoanField(
    'annualInterestRate',
    values.annualInterestRate
  );
  if (rateResult.error) {
    errors.annualInterestRate = rateResult.error;
  }

  const tenureResult = validateLoanField('tenureYears', values.tenureYears);
  if (tenureResult.error) {
    errors.tenureYears = tenureResult.error;
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    parsedInput: isValid
      ? {
          principal: principalResult.value,
          annualInterestRate: rateResult.value,
          tenureYears: tenureResult.value,
        }
      : null,
  };
}
