/**
 * Unit tests for {@link validateLoanForm}.
 *
 * @module tests/validation
 */

import { describe, expect, it } from 'vitest';
import { validateLoanForm } from '../src/utils/validation';

describe('validateLoanForm', () => {
  it('validates clean inputs and returns parsed numbers', () => {
    const validationResult = validateLoanForm({
      principal: '500000',
      annualInterestRate: '7.5',
      tenureYears: '15',
    });

    expect(validationResult.isValid).toBe(true);
    expect(validationResult.errors).toEqual({});
    expect(validationResult.parsedInput).toEqual({
      principal: 500000,
      annualInterestRate: 7.5,
      tenureYears: 15,
    });
  });

  it('flags out-of-range values with clear messages', () => {
    const validationResult = validateLoanForm({
      principal: '100',
      annualInterestRate: '75',
      tenureYears: '0',
    });

    expect(validationResult.isValid).toBe(false);
    expect(validationResult.errors.principal).toBeDefined();
    expect(validationResult.errors.annualInterestRate).toBeDefined();
    expect(validationResult.errors.tenureYears).toBeDefined();
    expect(validationResult.parsedInput).toBeNull();
  });

  it('flags empty or non-numeric strings', () => {
    const validationResult = validateLoanForm({
      principal: '',
      annualInterestRate: 'abc',
      tenureYears: '10',
    });

    expect(validationResult.isValid).toBe(false);
    expect(validationResult.errors.principal).toBeDefined();
    expect(validationResult.errors.annualInterestRate).toBeDefined();
    expect(validationResult.errors.tenureYears).toBeUndefined();
  });
});
