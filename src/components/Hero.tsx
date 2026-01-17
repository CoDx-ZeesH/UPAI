'use client';

import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import Button from './ui/Button';

const HeroContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
  overflow: hidden;
`;

const MarqueeSection = styled.div`
  height: 300px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e5e5;
  position: relative;
  overflow: hidden;

  /* Grid lines for this section */
  &::before {
    content: '';
    position: absolute;
    left: 240px;
    top: 0;
    bottom: 0;
    width: 1px;
    background: #e5e5e5;
    z-index: 10;
  }
  &::after {
    content: '';
    position: absolute;
    right: 240px;
    top: 0;
    bottom: 0;
    width: 1px;
    background: #e5e5e5;
    z-index: 10;
  }

  @media (max-width: 1024px) {
    height: 200px;
    &::before, &::after { display: none; }
  }
`;

const MarqueeText = styled(motion.div)`
  font-family: var(--font-display);
  font-size: 15vw;
  line-height: 1;
  white-space: nowrap;
  font-weight: 900;
  text-transform: uppercase;
  color: var(--color-foreground);
  user-select: none;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr 1fr;
  min-height: 600px;
  position: relative; 

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.div`
  border-right: 1px solid #e5e5e5;
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  h1 {
    font-family: var(--font-mono);
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 2rem;
    max-width: 200px;
  }

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid #e5e5e5;
    padding: 2rem;
    h1 { max-width: 100%; }
  }
`;

const CenterStage = styled.div`
  border-right: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  position: relative;

  /* Corner accents */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 20px;
    height: 20px;
    border-top: 4px solid var(--color-primary);
    border-left: 4px solid var(--color-primary);
  }
  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 20px;
    height: 20px;
    border-top: 4px solid var(--color-primary);
    border-right: 4px solid var(--color-primary);
  }
`;

const RightPanel = styled.div`
  display: flex;
  flex-direction: column;
`;

const PanelItem = styled.div`
  flex: 1;
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  &:last-child {
    border-bottom: none;
  }

  &::after {
    content: '⌝';
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 1.5rem;
    color: #999;
  }
  &::before {
    content: '⌞';
    position: absolute;
    bottom: 1rem;
    left: 1rem;
    font-size: 1.5rem;
    color: #999;
  }
`;

const RobotPlaceholder = styled.div`
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  position: relative;
  
  &::after {
    content: '🤖';
    font-size: 5rem;
  }
`;

export default function Hero() {
  return (
    <HeroContainer>
      <MarqueeSection>
        <div className="absolute top-4 left-4 w-3 h-3 bg-primary" />
        <div className="absolute top-4 right-4 w-3 h-3 bg-primary" />
        <div className="absolute bottom-4 left-4 w-3 h-3 bg-primary" />
        <div className="absolute bottom-4 right-4 w-3 h-3 bg-primary" />

        <MarqueeText
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          BUILDING UPAI - BUILDING UPAI -
        </MarqueeText>
        <MarqueeText
          initial={{ x: "100%" }}
          animate={{ x: "0%" }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          BUILDING UPAI - BUILDING UPAI -
        </MarqueeText>
      </MarqueeSection>

      <ContentGrid>
        <Sidebar>
          <h1>
            Empowering the next generation of EdTech innovators to build the classroom of tomorrow.
          </h1>
          <Button>Register for Hackathon</Button>
        </Sidebar>

        <CenterStage>
          {/* Placeholder for the 3D robot */}
          <RobotPlaceholder />
        </CenterStage>

        <RightPanel>
          <PanelItem>
            <img src="/placeholder-logo.svg" alt="Sponsor Object" className="w-1/2 opacity-50" />
          </PanelItem>
          <PanelItem className="flex justify-between px-8 w-full">
            <span className="font-mono text-xs">OUR SPONSORS:</span>
            <div className="flex gap-4">{'< >'}</div>
          </PanelItem>
        </RightPanel>
      </ContentGrid>
    </HeroContainer>
  );
}
