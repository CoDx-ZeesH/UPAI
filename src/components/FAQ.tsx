'use client';

import styled from '@emotion/styled';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SectionContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
`;

const HeaderGrid = styled.div`
  display: grid;
  grid-template-columns: 300px 300px 1fr;
  min-height: 250px;
  border-bottom: 1px solid #e5e5e5;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const TitleBox = styled.div`
  border-right: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  
  h2 {
    font-family: var(--font-display);
    font-size: 5rem;
    text-transform: uppercase;
  }

  @media (max-width: 1024px) { border-right: none; border-bottom: 1px solid #e5e5e5; }
`;

const IconBox = styled.div`
  border-right: 1px solid #e5e5e5;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Placeholder 3D shape */
  .shape {
    font-size: 5rem;
  }

  @media (max-width: 1024px) { border-right: none; border-bottom: 1px solid #e5e5e5; }
`;

const DescriptionBox = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  h3 {
    font-family: var(--font-mono);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    &:before { content: '■'; font-size: 0.8em; }
  }
  
  p {
    font-family: var(--font-mono);
    color: #666;
  }
`;

const QuestionsList = styled.div`
  background: var(--color-background);
`;

const QuestionItem = styled.div`
  border-bottom: 1px solid #e5e5e5;
  
  button {
    width: 100%;
    padding: 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: left;
    font-family: var(--font-mono);
    font-size: 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: background 0.2s;
    
    &:hover {
      background: rgba(255,255,255,0.5);
    }
  }
`;

const PlusButton = styled.span<{ isOpen: boolean }>`
  width: 40px;
  height: 40px;
  background: var(--color-primary);
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: transform 0.3s;
  transform: ${({ isOpen }) => isOpen ? 'rotate(45deg)' : 'rotate(0)'};
`;

const Answer = styled(motion.div)`
  overflow: hidden;
  padding: 0 2rem;
  color: #666;
  font-family: var(--font-sans);
  line-height: 1.6;
`;

const FAQ_ITEMS = [
  { q: "When and where is UPAI?", a: "The hackathon takes place on October 15-17, 2026, at the Grand Tech Arena in San Francisco. Virtual participation is also available." },
  { q: "How big can my team be?", a: "Teams can range from 2 to 5 members. You can find teammates at our team formation event on the first day." },
  { q: "Who can participate?", a: "Students, educators, and developers from all backgrounds are welcome. No prior experience in EdTech is required." },
  { q: "Do I keep the rights to my project?", a: "Yes! You own 100% of the IP you create during the hackathon. We just want to help you build it." },
  { q: "Is there a registration fee?", a: "No, UPAI is completely free for all admitted participants, thanks to our generous sponsors." },
  { q: "What should I bring?", a: "Bring your laptop, charger, and valid ID. Review the hacker guide for a full packing list." }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <SectionContainer>
      <HeaderGrid>
        <TitleBox><h2>FAQ</h2></TitleBox>
        <IconBox>
          <div className="shape">🕸️</div>
        </IconBox>
        <DescriptionBox>
          <h3>Most Common Questions</h3>
          <p>No worries, here you can find all the answers</p>
        </DescriptionBox>
      </HeaderGrid>

      <QuestionsList>
        {FAQ_ITEMS.map((item, i) => (
          <QuestionItem key={i}>
            <button onClick={() => toggle(i)}>
              {item.q}
              <PlusButton isOpen={openIndex === i}>+</PlusButton>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <Answer
                  initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginBottom: '2rem' }}
                  exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                >
                  {item.a}
                </Answer>
              )}
            </AnimatePresence>
          </QuestionItem>
        ))}
      </QuestionsList>
    </SectionContainer>
  );
}
