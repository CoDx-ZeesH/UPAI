'use client';

import styled from '@emotion/styled';
import Button from './ui/Button';

const SectionContainer = styled.section`
  border-bottom: 1px solid #e5e5e5;
  background-color: var(--color-background);
  display: grid;
  grid-template-columns: 1fr 300px;
  min-height: 200px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FormSection = styled.div`
  padding: 4rem;
  border-right: 1px solid #e5e5e5;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  h3 {
    font-family: var(--font-mono);
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 2rem;
  }
`;

const InputGroup = styled.div`
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 1rem;
  
  input {
    flex: 1;
    border: none;
    background: transparent;
    font-family: var(--font-mono);
    font-size: 1.2rem;
    color: var(--color-foreground);
    outline: none;
    
    &::placeholder {
      color: #999;
    }
  }
`;

const Sidebar = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #f9f9f9;
  text-align: right;
  
  span {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #999;
    margin-bottom: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

export default function Newsletter() {
    return (
        <SectionContainer>
            <FormSection>
                <h3>Subscribe to be in touch*</h3>
                <InputGroup>
                    <input type="email" placeholder="Your e-mail" />
                </InputGroup>
            </FormSection>
            <Sidebar>
                <span>*ONLY VALUABLE RESOURCES</span>
                <Button>SUBSCRIBE</Button>
            </Sidebar>
        </SectionContainer>
    );
}
