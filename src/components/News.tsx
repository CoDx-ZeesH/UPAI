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
    max-width: 800px;
  }
`;

const NewsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 600px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const NewsCard = styled.div`
  border-right: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 3rem;
  background: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  transition: background 0.3s;
  
  &:hover {
    background: #fcfcfc;
  }
  
  /* Corner indicator */
  &::before {
    content: '↓';
    position: absolute;
    top: 2rem;
    right: 2rem;
    font-size: 1.5rem;
    color: #999;
  }
`;

const NewsImage = styled.div`
  width: 100%;
  height: 300px;
  background: #f0f0f0;
  border-radius: 12px;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::after {
    content: '📰';
    font-size: 4rem;
    opacity: 0.5;
  }
`;

const NewsContent = styled.div`
  h3 {
    font-family: var(--font-mono);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.4;
    margin-bottom: 1rem;
    min-height: 3em;
  }
  
  p {
    font-family: var(--font-mono);
    font-size: 0.9rem;
    color: #666;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const VisitLink = styled.div`
  border-left: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 2rem;
  
  span {
    font-family: var(--font-mono);
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }
  
  button {
    width: 50px;
    height: 50px;
    background: black;
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s;
    
    &:hover {
      transform: translateX(5px);
    }
  }
`;

/* 
  Layout Logic:
  - Top row: Large Text ("LATEST NEWS") + "Visit our blog" box
  - Bottom row: Grid of 2 NewsCards
*/

const TopRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  border-bottom: 1px solid #e5e5e5;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const NEWS_ITEMS = [
    {
        title: "From Classroom to Startup: How Team 'Alpha' Secured Pre-Seed Funding",
        author: "Jayson Burgess",
        date: "October 13, 2025"
    },
    {
        title: "The Truth About EdTech: Why Most Gamification Fails (and How to Fix It)",
        author: "Jayson Burgess",
        date: "August 19, 2025"
    }
];

export default function News() {
    return (
        <SectionContainer>
            <TopRow>
                <LargeTextSection style={{ borderBottom: 'none' }}>
                    <h2>HACKATHON UPDATES</h2>
                </LargeTextSection>
                <VisitLink>
                    <span>Visit our blog</span>
                    <button>→</button>
                </VisitLink>
            </TopRow>

            <NewsGrid>
                {NEWS_ITEMS.map((item, i) => (
                    <NewsCard key={i}>
                        <div>
                            <NewsImage />
                            <NewsContent>
                                <h3>{item.title}</h3>
                            </NewsContent>
                        </div>
                        <NewsContent>
                            <p>
                                <span className="w-6 h-6 bg-gray-300 rounded-full inline-block" />
                                by {item.author}
                            </p>
                            <div className="flex justify-between w-full mt-4 text-xs text-gray-400 font-mono uppercase">
                                <span>Announcements</span>
                                <span>{item.date}</span>
                            </div>
                        </NewsContent>
                    </NewsCard>
                ))}
            </NewsGrid>
        </SectionContainer>
    );
}
