'use client';

import styled from '@emotion/styled';

const SectionContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
`;

const LargeTextSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 4rem 2rem;
  border-bottom: 1px solid #e5e5e5;
  position: relative;
  overflow: hidden;

  h2 {
    font-family: var(--font-display);
    font-size: 8vw;
    line-height: 1;
    text-transform: uppercase;
    color: var(--color-foreground);
  }
  
  /* Corner indicator */
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    right: 240px;
    width: 40px;
    height: 40px;
    border-left: 1px solid #e5e5e5;
    border-bottom: 1px solid #e5e5e5;
    background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.5'%3E%3Cpath d='M18 6L6 18M6 6l12 12'/%3E%3C/svg%3E") no-repeat center;
    background-size: 20px;
  }
`;

const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const MediaCard = styled.div`
  border-right: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 2rem;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  background: white;
  transition: background 0.3s;
  
  &:hover {
    background: #fcfcfc;
  }

  /* Corner markers */
  &::before {
    content: '';
    position: absolute;
    top: 2rem;
    left: 1rem;
    width: 8px;
    height: 8px;
    border-top: 1px solid #999;
    border-left: 1px solid #999;
  }
  &::after {
    content: '';
    position: absolute;
    bottom: 2rem;
    right: 1rem;
    width: 8px;
    height: 8px;
    border-bottom: 1px solid #999;
    border-right: 1px solid #999;
  }
`;

const LogoArea = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.2rem;
`;

const Quote = styled.p`
  font-family: var(--font-mono);
  font-size: 0.9rem;
  line-height: 1.6;
  color: #666;
`;

const MEDIA_ITEMS = [
  {
    source: 'TechCrunch',
    text: "UPAI sets a new record for student participation, bridging the gap between classroom theory and real-world tech."
  },
  {
    source: 'EdSurge',
    text: "How a weekend hackathon is redefining technical education: Inside UPAI's massive global event."
  },
  {
    source: 'Google for Education',
    text: "Partnering with UPAI to provide cloud resources and mentorship to the next wave of innovators."
  },
  {
    source: 'MIT Technology Review',
    text: "The projects emerging from UPAI are not just prototypes; they are the early stages of the next EdTech unicorns."
  }
];

export default function MediaPresence() {
  return (
    <SectionContainer>
      <LargeTextSection>
        <h2>Sponsors & Partners</h2>
      </LargeTextSection>
      <MediaGrid>
        {MEDIA_ITEMS.map((item, index) => (
          <MediaCard key={index}>
            <LogoArea>
              {/* Placeholder for SVG icon */}
              <div className="w-6 h-6 bg-black rounded-full" />
              {item.source}
              <span className="ml-auto text-xl">↗</span>
            </LogoArea>
            <Quote>{item.text}</Quote>
          </MediaCard>
        ))}
      </MediaGrid>
    </SectionContainer>
  );
}
