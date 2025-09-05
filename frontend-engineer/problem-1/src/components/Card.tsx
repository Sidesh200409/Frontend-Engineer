import React from "react";
import styled from "styled-components";

export interface CardProps {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Shell = styled.article`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 1rem;
  padding: 1rem;
  box-shadow: 0 1px 2px rgba(0,0,0,0.06);
  display: grid;
  gap: 0.75rem;
`;

export const Card: React.FC<CardProps> = ({ title, children, footer }) => (
  <Shell>
    {title && <h3 style={{ margin: 0 }}>{title}</h3>}
    <div>{children}</div>
    {footer && <div>{footer}</div>}
  </Shell>
);
