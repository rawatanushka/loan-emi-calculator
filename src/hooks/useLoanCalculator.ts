/**
 * Custom React hook encapsulating loan form state, touched-field tracking,
 * validation, and memoized EMI calculation.
 *
 * @module hooks/useLoanCalculator
 */

import { useCallback, useMemo, useState } from 'react';
import {
  EmiResultData,
  LoanFormField,
  LoanFormValues,
  LoanTouchedFields,
  LoanValidationErrors,
} from '../types/loan';
import { calculateEmi } from '../utils/calculateEmi';
import { validateLoanForm } from '../utils/validation';

/**
 * Default loan parameter values loaded on initial render and on form reset.
 */
const DEFAULT_LOAN_FORM_VALUES: LoanFormValues = {
  principal: '1000000',
  annualInterestRate: '8.5',
  tenureYears: '20',
};

/**
 * Initial untouched state shared by initial mount and form reset.
 */
const INITIAL_TOUCHED_FIELDS: LoanTouchedFields = {
  principal: false,
  annualInterestRate: false,
  tenureYears: false,
};

/**
 * Return value exposed by {@link useLoanCalculator}.
 */
export interface UseLoanCalculatorReturn {
  /** Current raw string values for all loan form inputs. */
  formValues: LoanFormValues;
  /** Visible validation errors filtered to fields that have been blurred. */
  errors: LoanValidationErrors;
  /** Indicates whether all current loan form values are valid. */
  isValid: boolean;
  /** Calculated EMI breakdown when inputs are valid; otherwise `null`. */
  result: EmiResultData | null;
  /** Updates the string value for a specific loan form field. */
  handleFieldChange: (field: LoanFormField, value: string) => void;
  /** Marks a specific loan form field as touched so its validation error can display. */
  handleFieldBlur: (field: LoanFormField) => void;
  /** Resets all loan form values and touched states back to their defaults. */
  handleReset: () => void;
}

/**
 * Manages controlled loan calculator state, field-level touched tracking,
 * validation errors, and memoized EMI results.
 *
 * @remarks
 * Validation errors are gated by `touched` state so users are not shown
 * error messages before leaving a field. Handlers and derived objects are
 * memoized to preserve referential equality for memoized child components.
 *
 * @param initialValues - Optional initial string values for the loan form.
 * @returns Form state, visible errors, validity flag, EMI result, and event handlers.
 */
export function useLoanCalculator(
  initialValues: LoanFormValues = DEFAULT_LOAN_FORM_VALUES
): UseLoanCalculatorReturn {
  const [formValues, setFormValues] = useState<LoanFormValues>(initialValues);
  const [touched, setTouched] = useState<LoanTouchedFields>(
    INITIAL_TOUCHED_FIELDS
  );

  const validation = useMemo(() => validateLoanForm(formValues), [formValues]);

  const parsedPrincipal = validation.parsedInput?.principal ?? null;
  const parsedAnnualInterestRate =
    validation.parsedInput?.annualInterestRate ?? null;
  const parsedTenureYears = validation.parsedInput?.tenureYears ?? null;

  const result: EmiResultData | null = useMemo(() => {
    if (
      parsedPrincipal === null ||
      parsedAnnualInterestRate === null ||
      parsedTenureYears === null
    ) {
      return null;
    }
    return calculateEmi({
      principal: parsedPrincipal,
      annualInterestRate: parsedAnnualInterestRate,
      tenureYears: parsedTenureYears,
    });
  }, [parsedPrincipal, parsedAnnualInterestRate, parsedTenureYears]);

  /**
   * Updates the specified form field with a new string value.
   *
   * @param field - Target form field identifier.
   * @param value - New raw input value.
   */
  const handleFieldChange = useCallback(
    (field: LoanFormField, value: string) => {
      setFormValues((previousValues) => ({
        ...previousValues,
        [field]: value,
      }));
    },
    []
  );

  /**
   * Marks the specified form field as touched on blur.
   *
   * @param field - Target form field identifier.
   */
  const handleFieldBlur = useCallback((field: LoanFormField) => {
    setTouched((previousTouched) =>
      previousTouched[field]
        ? previousTouched
        : {
            ...previousTouched,
            [field]: true,
          }
    );
  }, []);

  /**
   * Restores default loan parameters and clears all touched flags.
   */
  const handleReset = useCallback(() => {
    setFormValues(DEFAULT_LOAN_FORM_VALUES);
    setTouched(INITIAL_TOUCHED_FIELDS);
  }, []);

  const visibleErrors: LoanValidationErrors = useMemo(
    () => ({
      principal: touched.principal ? validation.errors.principal : undefined,
      annualInterestRate: touched.annualInterestRate
        ? validation.errors.annualInterestRate
        : undefined,
      tenureYears: touched.tenureYears
        ? validation.errors.tenureYears
        : undefined,
    }),
    [touched, validation.errors]
  );

  return {
    formValues,
    errors: visibleErrors,
    isValid: validation.isValid,
    result,
    handleFieldChange,
    handleFieldBlur,
    handleReset,
  };
}
