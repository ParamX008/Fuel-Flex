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

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <Container>
      <PlaceholderCard>
        <h1>Product Detail Page</h1>
        <p>Product ID: {id}</p>
        <p>This page will show detailed product information, reviews, and purchase options.</p>
      </PlaceholderCard>
    </Container>
  );
};

export default ProductDetailPage;