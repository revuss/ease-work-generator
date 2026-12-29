import { type InputHTMLAttributes, useId } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function Input({
  label,
  hint,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      <input
        id={inputId}
        className={`input ${className}`}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        {...props}
      />
      {hint ? <small id={`${inputId}-hint`}>{hint}</small> : null}
    </div>
  );
}
