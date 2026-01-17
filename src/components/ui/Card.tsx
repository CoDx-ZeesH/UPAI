'use client';

import styled from '@emotion/styled';

const CardContainer = styled.div`
  background-color: var(--color-surface);
  border: 1px solid #e5e5e5;
  padding: 2rem;
  position: relative;
  transition: border-color 0.3s ease;

  /* Corner markers */
  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 10px;
    height: 10px;
    border: 2px solid transparent;
    transition: border-color 0.3s ease;
  }

  &::before {
    top: -1px;
    left: -1px;
    border-top-color: #333;
    border-left-color: #333;
  }

  &::after {
    bottom: -1px;
    right: -1px;
    border-bottom-color: #333;
    border-right-color: #333;
  }

  &:hover {
    border-color: #999;
  }
`;

export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
    return <CardContainer className={className}>{children}</CardContainer>;
}
