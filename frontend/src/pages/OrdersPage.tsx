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

const OrdersPage: React.FC = () => {
  return (
    <Container>
      <PlaceholderCard>
        <h1>My Orders</h1>
        <p>This page will show the user's order history and tracking information.</p>
      </PlaceholderCard>
    </Container>
  );
};

export default OrdersPage;