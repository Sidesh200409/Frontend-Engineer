import React from "react";
import styled from "styled-components";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
  id?: string;
}

const Field = styled.div`
  display: grid;
  gap: 0.375rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
`;

const Control = styled.input<{ $hasError: boolean }>`
  padding: 0.625rem 0.75rem;
  border-radius: 0.75rem;
  border: 1px solid ${({ theme, $hasError }) => ($hasError ? "#ef4444" : theme.colors.border)};
  background: ${({ theme }) => theme.colors.surface};
  &:focus { outline: 3px solid ${({ theme }) => theme.colors.focus}; outline-offset: 2px; }
`;

const Help = styled.div<{ $error?: boolean }>`
  font-size: 0.8rem;
  color: ${({ $error }) => ($error ? "#b91c1c" : "#475569")};
`;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, id, ...rest }, ref) => {
    const inputId = id || React.useId();
    const helpId = `${inputId}-help`;
    return (
      <Field>
        <Label htmlFor={inputId}>{label}</Label>
        <Control
          id={inputId}
          ref={ref}
          aria-describedby={helperText ? helpId : undefined}
          aria-invalid={!!error || undefined}
          $hasError={!!error}
          {...rest}
        />
        {(helperText || error) && (
          <Help id={helpId} $error={!!error}>
            {error ?? helperText}
          </Help>
        )}
      </Field>
    );
  }
);
Input.displayName = "Input";
