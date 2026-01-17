'use client';

import styled from '@emotion/styled';

const SectionContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
`;

const LargeTextSection = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  border-bottom: 1px solid #e5e5e5;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const TitleBox = styled.div`
  padding: 4rem 2rem;
  border-right: 1px solid #e5e5e5;
  h2 {
    font-family: var(--font-display);
    font-size: 6vw;
    line-height: 1;
    text-transform: uppercase;
    color: var(--color-foreground);
  }
`;

const SubTickBox = styled.div`
  padding: 4rem 2rem;
  border-right: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  h3 {
    font-family: var(--font-mono);
    font-size: 1.5rem;
    font-weight: 700;
  }
  p {
    font-family: var(--font-mono);
    color: #666;
    margin-top: 0.5rem;
  }
`;

const ControlsBox = styled.div`
  background: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  font-size: 2rem;
  
  button {
    width: 60px;
    height: 60px;
    border: 1px solid #e5e5e5;
    background: white;
    cursor: pointer;
    transition: all 0.2s;
    &:hover { background: #eee; }
  }
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const TeamCard = styled.div`
  border-right: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 2rem;
  background: white;
  text-align: center;
  
  h4 {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
  
  span {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    text-transform: uppercase;
    color: #666;
    display: block;
    margin-bottom: 2rem;
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: #eee;
  margin-bottom: 1.5rem;
  position: relative;
  overflow: hidden;
  
  /* Corner accents */
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 10px;
    height: 10px;
    border-bottom: 2px solid var(--color-primary);
    border-left: 2px solid var(--color-primary);
  }
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 10px;
    height: 10px;
    border-bottom: 2px solid var(--color-primary);
    border-right: 2px solid var(--color-primary);
  }
`;

const BioLink = styled.a`
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-foreground);
  cursor: pointer;
  
  &:after {
    content: ' +';
    color: var(--color-primary);
  }
`;

const TEAM_MEMBERS = [
  { name: 'Dr. Emily Carter', role: 'Head Judge - MIT' },
  { name: 'James Kim', role: 'Lead Organizer' },
  { name: 'Sofia Davis', role: 'Sponsorship Lead' },
  { name: 'Alex Patron', role: 'Tech Operations' }
];

export default function Team() {
  return (
    <SectionContainer>
      <LargeTextSection>
        <TitleBox><h2>Organizers</h2></TitleBox>
        <SubTickBox>
          <h3>By Students</h3>
          <p>For Students</p>
        </SubTickBox>
        <ControlsBox>
          <button>‹</button>
          <button>›</button>
        </ControlsBox>
      </LargeTextSection>

      <TeamGrid>
        {TEAM_MEMBERS.map((member, i) => (
          <TeamCard key={i}>
            <h4>{member.name}</h4>
            <span>{member.role}</span>
            <ImageContainer>
              {/* Placeholder for grayscale image */}
              <div className="w-full h-full bg-gradient-to-tr from-gray-200 to-gray-400 grayscale" />
            </ImageContainer>
            <BioLink>Bio</BioLink>
          </TeamCard>
        ))}
      </TeamGrid>
    </SectionContainer>
  );
}
