import React from 'react';
import { useParams } from 'react-router-dom';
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

const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();

  return (
    <Container>
      <PlaceholderCard>
        <h1>Order Confirmation</h1>
        <p>Order ID: {orderId}</p>
        <p>This page will show order details and confirmation information.</p>
      </PlaceholderCard>
    </Container>
  );
};

export default OrderConfirmationPage;