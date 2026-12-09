/**
 * Loan parameter input form component.
 *
 * @module components/LoanForm
 */

import { FormEvent, memo, useMemo } from 'react';
import {
  LoanFormField,
  LoanFormValues,
  LoanValidationErrors,
} from '../types/loan';
import { LOAN_CONSTRAINTS } from '../utils/validation';
import { InputField } from './InputField';

/**
 * Props accepted by the {@link LoanForm} component.
 */
export interface LoanFormProps {
  /** Current raw string values for all loan input fields. */
  values: LoanFormValues;
  /** Visible validation errors keyed by field name. */
  errors: LoanValidationErrors;
  /** Callback invoked when any loan parameter input value changes. */
  onChange: (field: LoanFormField, value: string) => void;
  /** Callback invoked when any loan parameter input loses focus. */
  onBlur: (field: LoanFormField) => void;
  /** Callback invoked when the user clicks the reset button. */
  onReset: () => void;
}

/**
 * Prevents native form submission when pressing Enter inside an input field.
 *
 * @param event - Form submission event.
 */
function preventFormSubmit(event: FormEvent<HTMLFormElement>): void {
  event.preventDefault();
}

/**
 * Renders the controlled form for entering loan principal, annual interest rate,
 * and repayment tenure, along with a reset action.
 *
 * @remarks
 * Uses `noValidate` so validation feedback is consistently handled by
 * application logic rather than browser-native tooltips. Per-field handlers are
 * memoized so unchanged {@link InputField} instances avoid unnecessary re-renders.
 *
 * @param props - Form values, validation errors, and field interaction handlers.
 * @returns Accessible loan parameter form.
 */
export const LoanForm = memo(function LoanForm({
  values,
  errors,
  onChange,
  onBlur,
  onReset,
}: LoanFormProps) {
  const fieldHandlers = useMemo(
    () => ({
      principal: {
        onChange: (value: string) => onChange('principal', value),
        onBlur: () => onBlur('principal'),
      },
      annualInterestRate: {
        onChange: (value: string) => onChange('annualInterestRate', value),
        onBlur: () => onBlur('annualInterestRate'),
      },
      tenureYears: {
        onChange: (value: string) => onChange('tenureYears', value),
        onBlur: () => onBlur('tenureYears'),
      },
    }),
    [onChange, onBlur]
  );

  return (
    <form
      className="loan-form"
      onSubmit={preventFormSubmit}
      aria-label="Loan EMI Parameters"
      noValidate
    >
      <div className="form-header">
        <h2>Loan Details</h2>
        <button type="button" className="reset-button" onClick={onReset}>
          Reset Defaults
        </button>
      </div>

      <InputField
        id="principal"
        label="Loan Amount"
        prefix="₹"
        value={values.principal}
        onChange={fieldHandlers.principal.onChange}
        onBlur={fieldHandlers.principal.onBlur}
        error={errors.principal}
        min={LOAN_CONSTRAINTS.MIN_PRINCIPAL}
        max={LOAN_CONSTRAINTS.MAX_PRINCIPAL}
        step="1000"
        placeholder="e.g. 1000000"
      />

      <InputField
        id="annualInterestRate"
        label="Annual Interest Rate"
        suffix="%"
        value={values.annualInterestRate}
        onChange={fieldHandlers.annualInterestRate.onChange}
        onBlur={fieldHandlers.annualInterestRate.onBlur}
        error={errors.annualInterestRate}
        min={LOAN_CONSTRAINTS.MIN_ANNUAL_INTEREST_RATE}
        max={LOAN_CONSTRAINTS.MAX_ANNUAL_INTEREST_RATE}
        step="0.1"
        placeholder="e.g. 8.5"
      />

      <InputField
        id="tenureYears"
        label="Loan Tenure"
        suffix="Years"
        value={values.tenureYears}
        onChange={fieldHandlers.tenureYears.onChange}
        onBlur={fieldHandlers.tenureYears.onBlur}
        error={errors.tenureYears}
        min={LOAN_CONSTRAINTS.MIN_TENURE_YEARS}
        max={LOAN_CONSTRAINTS.MAX_TENURE_YEARS}
        step="1"
        placeholder="e.g. 20"
      />
    </form>
  );
});
