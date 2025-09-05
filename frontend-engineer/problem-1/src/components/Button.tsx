import React from "react";
import styled from "styled-components";

type Variant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

const StyledButton = styled.button<{ $variant: Variant }>`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: ${({ theme }) => theme.radius};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 0.625rem 1rem;
  font-weight: 600;
  cursor: pointer;
  background: ${({ $variant, theme }) =>
    $variant === "primary" ? theme.colors.primary : $variant === "secondary" ? theme.colors.surface : "transparent"};
  color: ${({ $variant, theme }) =>
    $variant === "primary" ? theme.colors.primaryText : theme.colors.text};
  transition: transform 120ms ease, box-shadow 120ms ease, background 120ms ease;
  box-shadow: 0 1px 2px rgba(0,0,0,0.06);
  &:hover { transform: translateY(-1px); }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", isLoading = false, icon, children, ...rest }, ref) => (
    <StyledButton
      {...rest}
      ref={ref}
      $variant={variant}
      aria-busy={isLoading || undefined}
      aria-live="polite"
    >
      {icon}
      <span>{isLoading ? "Loading…" : children}</span>
    </StyledButton>
  )
);
Button.displayName = "Button";
