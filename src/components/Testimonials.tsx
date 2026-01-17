'use client';

import styled from '@emotion/styled';

const SectionContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
`;

const LargeTextSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 2rem;
  border-bottom: 1px solid #e5e5e5;
  
  h2 {
    font-family: var(--font-display);
    font-size: 6vw;
    line-height: 1;
    text-transform: uppercase;
    color: var(--color-foreground);
  }
  
  p {
    font-family: var(--font-mono);
    max-width: 300px;
    font-size: 1.2rem;
    font-weight: 600;
    
    &::before {
      content: '■ ';
    }
  }
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr) 300px; /* Last column for empty space or navigation */
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const TestimonialCard = styled.div`
  border-right: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 2rem;
  background: white;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-height: 600px;
  position: relative;
`;

const Avatar = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  .img-placeholder {
    width: 80px;
    height: 80px;
    background: #eee;
    border-radius: 12px; 
    /* Hex or irregular clip-path could go here for more flair */
  }
  
  div {
    display: flex;
    flex-direction: column;
    
    strong {
      font-family: var(--font-mono);
      font-size: 1.2rem;
      margin-bottom: 0.25rem;
    }
    
    span {
      font-family: var(--font-sans);
      color: #666;
      font-size: 0.9rem;
    }
  }
`;

const TestimonialText = styled.div`
  font-family: var(--font-mono);
  font-size: 0.85rem;
  line-height: 1.8;
  color: #333;
  flex: 1;
`;

const SideText = styled.div`
  writing-mode: vertical-rl;
  text-orientation: mixed;
  position: absolute;
  right: 1rem;
  bottom: 2rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: #999;
  letter-spacing: 0.1em;
`;

const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'Winner 2024 - AI Track',
    text: "UPAI was a transformative experience. In just 48 hours, I went from a rough idea about AI tutoring to a working prototype that investors were interested in. The mentorship was unparalleled."
  },
  {
    name: 'David Chen',
    role: 'Finalist - Gamification',
    text: "The energy at this hackathon is unmatched. Collaborating with students from around the world to solve real educational problems gave me a new perspective on what's possible with technology."
  },
  {
    name: 'Elena Rodriguez',
    role: 'Frontend Developer',
    text: "I joined as a solo hacker and found an amazing team. We built an accessibility tool for dyslexic students that is now being piloted in three local schools. Ideally the best start for any edtech career."
  }
];

export default function Testimonials() {
  return (
    <SectionContainer>
      <LargeTextSection>
        <h2>Participant Stories</h2>
        <p>Hear from past winners</p>
      </LargeTextSection>
      <TestimonialGrid>
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={i}>
            <Avatar>
              <div className="img-placeholder" />
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </Avatar>
            <TestimonialText>
              {t.text}
            </TestimonialText>
            <SideText>TESTIMONIAL 0{i + 1}</SideText>

            {/* Corner decoration */}
            <div className="absolute bottom-4 left-4 text-2xl text-gray-300">⌞</div>
            <div className="absolute top-4 right-4 text-2xl text-gray-300">⌝</div>
          </TestimonialCard>
        ))}
        {/* Placeholder for the 4th column which seems to contain controls/image in design */}
        <div className="border-b border-r border-[#e5e5e5] bg-[#f9f9f9] flex items-center justify-center p-8">
          <div className="w-full h-full border border-dashed border-gray-300 rounded-lg flex items-center justify-center">
            <span className="font-mono text-gray-400">NEXT ➟</span>
          </div>
        </div>
      </TestimonialGrid>
    </SectionContainer>
  );
}
