import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const PlaceholderCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
  backdrop-filter: blur(20px);
`;

const CheckoutPage: React.FC = () => {
  return (
    <Container>
      <PlaceholderCard>
        <h1>Checkout</h1>
        <p>This page will handle the multi-step checkout process with billing, shipping, and payment.</p>
      </PlaceholderCard>
    </Container>
  );
};

export default CheckoutPage;