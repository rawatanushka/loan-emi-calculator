/**
 * Top-level application component composing the Loan EMI Calculator layout.
 *
 * @module App
 */

import { EmiResult } from './components/EmiResult';
import { LoanForm } from './components/LoanForm';
import { useLoanCalculator } from './hooks/useLoanCalculator';

/**
 * Root UI component that connects {@link useLoanCalculator} state to
 * {@link LoanForm} and {@link EmiResult}.
 *
 * @returns Application shell containing header, loan input form, and EMI summary.
 */
export function App() {
  const {
    formValues,
    errors,
    result,
    handleFieldChange,
    handleFieldBlur,
    handleReset,
  } = useLoanCalculator();

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Loan EMI Calculator</h1>
        <p>Estimate your monthly installments and total interest payable.</p>
      </header>

      <main className="calculator-grid">
        <LoanForm
          values={formValues}
          errors={errors}
          onChange={handleFieldChange}
          onBlur={handleFieldBlur}
          onReset={handleReset}
        />
        <EmiResult result={result} />
      </main>
    </div>
  );
}

export default App;
