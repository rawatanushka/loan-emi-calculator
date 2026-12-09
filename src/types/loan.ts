/**
 * Core domain types and interfaces for the Loan EMI Calculator.
 *
 * @module types/loan
 */

/**
 * Numeric loan parameters required to compute an Equated Monthly Installment (EMI).
 */
export interface LoanInput {
  /** Total loan principal amount in INR. */
  principal: number;
  /** Annual interest rate expressed as a percentage (e.g., `8.5` for 8.5%). */
  annualInterestRate: number;
  /** Repayment duration in years. */
  tenureYears: number;
}

/**
 * Raw string values managed by the controlled loan input form.
 */
export interface LoanFormValues {
  /** String representation of the loan principal amount input. */
  principal: string;
  /** String representation of the annual interest rate input. */
  annualInterestRate: string;
  /** String representation of the loan tenure in years input. */
  tenureYears: string;
}

/**
 * Union of field keys supported by {@link LoanFormValues}.
 */
export type LoanFormField = keyof LoanFormValues;

/**
 * Tracks whether each loan form field has been interacted with (blurred) by the user.
 */
export type LoanTouchedFields = Record<LoanFormField, boolean>;

/**
 * Field-level validation error messages for the loan input form.
 */
export interface LoanValidationErrors {
  /** Validation error message for the principal amount field, if invalid. */
  principal?: string;
  /** Validation error message for the annual interest rate field, if invalid. */
  annualInterestRate?: string;
  /** Validation error message for the loan tenure field, if invalid. */
  tenureYears?: string;
}

/**
 * Outcome returned by validating raw {@link LoanFormValues}.
 */
export interface LoanValidationResult {
  /** Indicates whether all loan form fields satisfy validation rules. */
  isValid: boolean;
  /** Map of validation error messages keyed by invalid field name. */
  errors: LoanValidationErrors;
  /** Parsed numeric loan parameters when valid; otherwise `null`. */
  parsedInput: LoanInput | null;
}

/**
 * Computed monthly installment and cumulative repayment breakdown for a loan.
 */
export interface EmiResultData {
  /** Fixed monthly installment payable over the loan tenure, rounded to 2 decimal places. */
  monthlyEmi: number;
  /** Cumulative amount payable over the full tenure, rounded to 2 decimal places. */
  totalPayment: number;
  /** Total interest component payable over the tenure, rounded to 2 decimal places. */
  totalInterest: number;
  /** Loan principal amount, rounded to 2 decimal places. */
  principalAmount: number;
  /** Total loan tenure converted to whole months. */
  tenureMonths: number;
}
