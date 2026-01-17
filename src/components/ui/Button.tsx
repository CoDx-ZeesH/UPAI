'use client';

import styled from '@emotion/styled';
import { css } from '@emotion/react';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const ButtonContainer = styled.button<{ variant: ButtonVariant }>`
  font-family: var(--font-display), sans-serif;
  font-weight: 600;
  text-transform: uppercase;
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  ${({ variant }) => {
    switch (variant) {
      case 'primary':
        return css`
          background-color: var(--color-primary);
          color: white;
          &:hover {
            opacity: 0.9;
            transform: translateY(-1px);
          }
        `;
      case 'secondary':
        return css`
          background-color: #1a1a1a;
          color: white;
          &:hover {
            background-color: #333;
          }
        `;
      case 'outline':
        return css`
          background-color: transparent;
          border: 1px solid #1a1a1a;
          color: var(--color-foreground);
          clip-path: none; /* Borders don't work well with clip-path on button directly without wrapper */
          border-radius: 4px; /* Fallback for outline */
          &:hover {
            background-color: var(--color-foreground);
            color: var(--color-background);
          }
        `;
      default:
        return '';
    }
  }}
`;

export default function Button({ children, variant = 'primary', ...props }: ButtonProps) {
  return (
    <ButtonContainer variant={variant} {...props}>
      {children}
    </ButtonContainer>
  );
}
