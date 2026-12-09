/**
 * EMI repayment summary and principal-to-interest breakdown display component.
 *
 * @module components/EmiResult
 */

import { memo } from 'react';
import { EmiResultData } from '../types/loan';

/**
 * Props accepted by the {@link EmiResult} component.
 */
export interface EmiResultProps {
  /** Computed EMI summary data, or `null` when form inputs are currently invalid. */
  result: EmiResultData | null;
}

/**
 * Shared `Intl.NumberFormat` instance for INR currency formatting without
 * re-initializing locale data on every render.
 */
const CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric currency value in Indian Rupees (INR) using the `en-IN` locale
 * rounded to the nearest whole rupee.
 *
 * @param amount - Monetary amount in INR to format.
 * @returns Localized currency string (e.g., `"₹8,678"`).
 */
const formatCurrency = (amount: number): string =>
  CURRENCY_FORMATTER.format(amount);

/**
 * Displays the calculated monthly EMI, principal vs. interest visual ratio bar,
 * and itemized repayment summary.
 *
 * @remarks
 * Uses an `aria-live="polite"` region so screen readers announce updates
 * non-intrusively as loan parameters change, and renders a fallback prompt
 * when `result` is `null`. Wrapped in `React.memo` to skip re-renders when
 * `result` is unchanged.
 *
 * @param props - Component props containing the calculated EMI summary.
 * @returns Repayment summary card or empty-state guidance section.
 */
export const EmiResult = memo(function EmiResult({ result }: EmiResultProps) {
  if (!result) {
    return (
      <section className="emi-result empty-state" aria-live="polite">
        <h2>Repayment Summary</h2>
        <p>Enter valid loan parameters to view your monthly EMI breakdown.</p>
      </section>
    );
  }

  const principalRatio =
    result.totalPayment > 0
      ? Math.round((result.principalAmount / result.totalPayment) * 100)
      : 0;
  const interestRatio = 100 - principalRatio;

  return (
    <section className="emi-result" aria-live="polite">
      <h2>Repayment Summary</h2>

      <div className="emi-highlight">
        <span className="emi-caption">Monthly EMI ({result.tenureMonths} months)</span>
        <strong className="emi-amount">{formatCurrency(result.monthlyEmi)}</strong>
      </div>

      <div
        className="ratio-bar"
        role="img"
        aria-label={`Principal ${principalRatio}%, Interest ${interestRatio}%`}
      >
        <div
          className="ratio-principal"
          style={{ width: `${principalRatio}%` }}
        />
        <div
          className="ratio-interest"
          style={{ width: `${interestRatio}%` }}
        />
      </div>

      <dl className="breakdown-list">
        <div className="breakdown-item">
          <dt>
            <span className="dot principal-dot" />
            Principal Amount ({principalRatio}%)
          </dt>
          <dd>{formatCurrency(result.principalAmount)}</dd>
        </div>

        <div className="breakdown-item">
          <dt>
            <span className="dot interest-dot" />
            Total Interest ({interestRatio}%)
          </dt>
          <dd>{formatCurrency(result.totalInterest)}</dd>
        </div>

        <div className="breakdown-item total">
          <dt>Total Amount Payable</dt>
          <dd>{formatCurrency(result.totalPayment)}</dd>
        </div>
      </dl>
    </section>
  );
});
