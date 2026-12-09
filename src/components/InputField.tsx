/**
 * Reusable accessible numeric input field component.
 *
 * @module components/InputField
 */

import { memo } from 'react';

/**
 * Props accepted by the {@link InputField} component.
 */
export interface InputFieldProps {
  /** Unique HTML `id` shared by the `<input>` and associated `<label>`. */
  id: string;
  /** Visible text label rendered above the input control. */
  label: string;
  /** Controlled string value of the numeric input. */
  value: string;
  /** Callback invoked with the updated string value whenever the input changes. */
  onChange: (value: string) => void;
  /** Optional callback invoked when the input loses focus. */
  onBlur?: () => void;
  /** Optional validation error message displayed below the input. */
  error?: string;
  /** Optional static text or symbol rendered inside the left side of the input wrapper. */
  prefix?: string;
  /** Optional static text or unit rendered inside the right side of the input wrapper. */
  suffix?: string;
  /** Optional HTML `min` attribute hint for numeric input controls. */
  min?: number;
  /** Optional HTML `max` attribute hint for numeric input controls. */
  max?: number;
  /**
   * Optional HTML `step` granularity for numeric input controls.
   *
   * @defaultValue 'any'
   */
  step?: string;
  /** Optional placeholder text displayed when the input value is empty. */
  placeholder?: string;
}

/**
 * Renders a labeled numeric input with optional prefix/suffix affixes and
 * accessible validation feedback.
 *
 * @remarks
 * Automatically binds `aria-invalid`, `aria-describedby`, and a `role="alert"`
 * message element whenever `error` is provided. Wrapped in `React.memo` so
 * untouched fields skip re-rendering when sibling inputs update.
 *
 * @param props - Configuration and event handlers for the input field.
 * @returns Accessible labeled input group.
 */
export const InputField = memo(function InputField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  prefix,
  suffix,
  min,
  max,
  step = 'any',
  placeholder,
}: InputFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="input-field">
      <label htmlFor={id} className="input-label">
        {label}
      </label>

      <div className={`input-wrapper ${error ? 'has-error' : ''}`}>
        {prefix && <span className="input-affix prefix">{prefix}</span>}
        <input
          id={id}
          type="number"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="input-control"
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>

      {error && (
        <p id={errorId} className="input-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
