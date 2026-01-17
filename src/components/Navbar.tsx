'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import Button from './ui/Button';

const NavContainer = styled.nav`
  border-bottom: 1px solid #e5e5e5;
  background: var(--color-background);
  position: sticky;
  top: 0;
  z-index: 50;
`;

const TopBar = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr 240px;
  height: 80px;
  border-bottom: 1px solid #e5e5e5;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr auto;
  }
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  padding: 0 2rem;
  border-right: 1px solid #e5e5e5;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  
  span {
    color: var(--color-primary);
    margin-right: 0.25rem;
  }
`;

const LinksSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  color: #666;
  text-decoration: none;
  transition: color 0.2s;
  letter-spacing: 0.05em;

  &:hover {
    color: var(--color-primary);
  }
`;

const ActionSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-left: 1px solid #e5e5e5;
  background-color: #f9f9f9;
`;

const LINKS = [
  { name: 'Tracks', href: '#' },
  { name: 'Schedule', href: '#' },
  { name: 'Sponsors', href: '#' },
  { name: 'Judges', href: '#' },
  { name: 'Logistics', href: '#' },
];

export default function Navbar() {
  return (
    <NavContainer>
      <TopBar>
        <LogoSection>
          <span>UPAI</span> HACKS
        </LogoSection>
        <LinksSection>
          {LINKS.map((link) => (
            <NavLink key={link.name} href={link.href}>
              {link.name}
            </NavLink>
          ))}
        </LinksSection>
        <ActionSection>
          <Button>Register Now</Button>
        </ActionSection>
      </TopBar>
    </NavContainer>
  );
}
