'use client';

import styled from '@emotion/styled';
import Button from './ui/Button';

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
  &::after {
    content: '◎';
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 1.5rem;
    color: #999;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 300px 300px 1fr;
  min-height: 500px;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureColumn = styled.div`
  border-right: 1px solid #e5e5e5;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  
  h3 {
    font-family: var(--font-mono); 
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    &::before {
      content: '■';
      font-size: 0.8em;
    }
  }

  p {
    font-family: var(--font-sans);
    color: #666;
    margin-bottom: 2rem;
  }
`;

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ListItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: #f9f9f9;
  border: 1px solid transparent;
  transition: all 0.2s;
  cursor: pointer;
  
  font-family: var(--font-mono);
  font-weight: 600;
  
  &:hover {
    background: #fff;
    border-color: #e5e5e5;
    transform: translateX(5px);
  }

  /* Tick icon approximation */
  &::before {
    content: '✔';
    color: var(--color-primary);
    margin-right: 0.5rem;
  }
`;

const InfoCard = styled.div`
  border: 1px solid #e5e5e5;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: white;
  margin-top: 1rem;
  border-radius: 20px;
  
  img {
    margin-bottom: 1rem;
    width: 64px;
    height: 64px;
    object-fit: contain;
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  min-height: 400px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  position: relative;
  
  &::after {
    content: '🧪';
    font-size: 5rem;
  }
`;

export default function Features() {
  return (
    <SectionContainer>
      <LargeTextSection>
        <h2>Hackathon Tracks</h2>
      </LargeTextSection>

      <ContentGrid>
        <FeatureColumn>
          <div>
            <h3>Building the Future of Learning</h3>
            <ListContainer>
              <ListItem>Gamification</ListItem>
              <ListItem>AI Tutors</ListItem>
              <ListItem>Accessibility</ListItem>
              <ListItem>Future of Work</ListItem>
            </ListContainer>
          </div>
          <Button className="mt-8">View Tracks</Button>
        </FeatureColumn>

        <FeatureColumn style={{ flex: 1.5, background: 'white' }}>
          <ImagePlaceholder />
        </FeatureColumn>

        <FeatureColumn>
          <div>
            <h3>Unlock Potential</h3>
            <p>What you get for building</p>

            <div className="grid grid-cols-2 gap-4">
              <InfoCard>
                <div className="text-4xl mb-4">🧠</div>
                <span className="font-mono text-sm">Mentorship & Workshops</span>
              </InfoCard>
              <InfoCard>
                <div className="text-4xl mb-4">🏆</div>
                <span className="font-mono text-sm">Prizes & Grants</span>
              </InfoCard>
            </div>
          </div>
        </FeatureColumn>
      </ContentGrid>
    </SectionContainer>
  );
}
