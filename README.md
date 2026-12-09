# Loan EMI Calculator

An interactive, modular Loan EMI Calculator built with **React 18**, **TypeScript**, and **Vite**. It computes fixed monthly installments (INR), total interest payable, and total repayment in real time, with accessible validation feedback and a visual principal-to-interest breakdown.

## Features

- **Real-Time EMI Calculation**: Computes monthly EMI, total interest, total payable amount, and tenure in months (`calculateEmi`), including a `0%` interest rate edge case.
- **Validated Input Controls**: Enforces bounded numeric inputs (`₹1,000`–`₹10,00,00,000` principal, `0%`–`50%` annual interest rate, and `1`–`40` years tenure) with blurred-field (`touched`) error display and a **Reset Defaults** action.
- **Accessible UI**: Wires `aria-invalid`, `aria-describedby`, `role="alert"`, and `aria-live="polite"` across form inputs and repayment summary updates.
- **Visual Repayment Breakdown**: Displays a proportional principal vs. interest bar alongside localized `en-IN` INR currency formatting.

## Architecture & Project Structure

```text
loan-emi-calculator/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── InputField.tsx      # Reusable accessible input with validation error display
│   │   ├── LoanForm.tsx        # Form collecting principal, interest rate, and tenure
│   │   └── EmiResult.tsx       # Repayment summary with principal vs. interest visual bar
│   ├── hooks/
│   │   └── useLoanCalculator.ts # Encapsulates form state, touch tracking, and memoized EMI results
│   ├── utils/
│   │   ├── calculateEmi.ts     # Pure, React-independent EMI formula & edge-case handling
│   │   └── validation.ts       # Centralized input bounds and validation logic
│   ├── types/
│   │   └── loan.ts             # Shared TypeScript interfaces
│   ├── App.tsx                 # Top-level layout composition
│   ├── main.tsx                # Application entry point
│   └── styles.css              # Responsive CSS styling
├── tests/
│   ├── calculateEmi.test.ts    # Unit tests for standard & 0% interest EMI calculations
│   └── validation.test.ts      # Unit tests for boundary & invalid input validation
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

## Key Design Decisions

1. **Framework-Independent Business Logic**: `calculateEmi.ts` and `validation.ts` are pure TypeScript functions with zero React imports, making them portable and trivial to unit-test.
2. **Custom Hook State Orchestration**: `useLoanCalculator.ts` manages form values, field-level `touched` state (so errors don't appear prematurely while typing), and memoized computation.
3. **Reusable Accessible UI Primitives**: `InputField.tsx` wires `aria-invalid`, `aria-describedby`, and `role="alert"` automatically whenever validation errors occur.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests
npm test

# Build for production
npm run build
```
