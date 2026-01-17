'use client';

import styled from '@emotion/styled';

const FooterContainer = styled.footer`
  background-color: var(--color-background);
  border-top: 1px solid #e5e5e5;
`;

const LargeTypeRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 300px;
  border-top: 1px solid #e5e5e5;
  overflow: hidden;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const LetterBox = styled.div`
  border-right: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  font-family: var(--font-display);
  font-size: 20vw;
  line-height: 1;
  font-weight: 900;
  color: var(--color-foreground);
  overflow: hidden;
  
  &:last-child { border-right: none; }
  
  span {
    position: absolute;
    bottom: -15%;
  }

  /* Orange square accents */
  .accent-tl {
     position: absolute;
     top: 1rem;
     left: 1rem;
     width: 10px;
     height: 10px;
     background-color: var(--color-primary);
  }
   .accent-br {
     position: absolute;
     bottom: 1rem;
     right: 1rem;
     width: 10px;
     height: 10px;
     background-color: var(--color-primary);
  }
`;

const LinksContainer = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    min-height: 300px;
    
    @media (max-width: 1024px) {
        grid-template-columns: 1fr 1fr;
    }
`;

const LinkColumn = styled.div`
    border-right: 1px solid #e5e5e5;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    
    h3 {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        text-transform: uppercase;
        color: #999;
        margin-bottom: 2rem;
    }
    
    a {
        font-family: var(--font-mono);
        color: var(--color-foreground);
        margin-bottom: 1rem;
        text-decoration: none; 
        font-weight: 600;
        cursor: pointer;
        
        &:hover { color: var(--color-primary); }
    }
`;

export default function Footer() {
  return (
    <FooterContainer>
      <LinksContainer>
        <LinkColumn>
          <h3>Ecosystem</h3>
          <a>UPAI AI</a>
          <a>UPAI Pad</a>
        </LinkColumn>
        <LinkColumn>
          <h3>Quick Links</h3>
          <a>Home</a>
          <a>Apply Now</a>
          <a>Help Center</a>
        </LinkColumn>
        <LinkColumn>
          <h3>Legal</h3>
          <a>Privacy Policy</a>
          <a>Cookie Policy</a>
          <a>Terms of Service</a>
        </LinkColumn>
        <LinkColumn style={{ borderRight: 'none', textAlign: 'right' }}>
          <a href="#">TELEGRAM ↗</a>
          <a href="#">X/TWITTER ↗</a>
          <a href="#">LINKEDIN ↗</a>
          <a href="#">MEDIUM ↗</a>
        </LinkColumn>
      </LinksContainer>

      <div className="border-t border-[#e5e5e5] p-8 font-mono text-xs text-gray-500 uppercase tracking-widest flex justify-between">
        <span>© 2026</span>
        <span>All rights reserved by UPAI.org.</span>
      </div>

      <LargeTypeRow>
        <LetterBox>
          <div className="accent-tl" />
          <span>U</span>
        </LetterBox>
        <LetterBox>
          <span>P</span>
        </LetterBox>
        <LetterBox>
          <span>A</span>
        </LetterBox>
        <LetterBox>
          <div className="accent-br" />
          <span>I</span>
        </LetterBox>
      </LargeTypeRow>
    </FooterContainer>
  );
}
