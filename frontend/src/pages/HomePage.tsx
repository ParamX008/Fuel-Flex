import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faShoppingCart, 
  faHeart, 
  faStar, 
  faSearch,
  faFilter,
  faSpinner
} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useNotification } from '../components/Notifications/NotificationProvider';
import { Product, ProductFilters } from '../types';
import { formatCurrency, getImageUrl } from '../utils/helpers';

const HomePage = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const HeroSection = styled.section`
  text-align: center;
  padding: 4rem 0;
  margin-bottom: 3rem;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #00d4ff, #7777c6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const SearchSection = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SearchInput = styled.div`
  position: relative;
  flex: 1;
  
  input {
    width: 100%;
    padding: 1rem 1rem 1rem 3rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    color: #fff;
    font-size: 1rem;
    backdrop-filter: blur(10px);
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }
    
    &:focus {
      border-color: #00d4ff;
      box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
    }
  }
  
  .search-icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255, 255, 255, 0.6);
  }
`;

const FilterSection = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const Select = styled.select`
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: #fff;
  backdrop-filter: blur(10px);
  cursor: pointer;
  
  option {
    background: #1a1f2e;
    color: #fff;
  }
  
  &:focus {
    border-color: #00d4ff;
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
`;

const ProductCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
  backdrop-filter: blur(10px);
  
  &:hover {
    transform: translateY(-8px);
    border-color: rgba(0, 212, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.1);
  }
`;

const ProductImage = styled.div`
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const ProductBadge = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: linear-gradient(135deg, #00d4ff, #0099cc);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: rgba(255, 107, 107, 0.8);
    transform: scale(1.1);
  }
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
`;

const ProductCategory = styled.span`
  color: #00d4ff;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ProductName = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0.5rem 0;
  color: #fff;
  line-height: 1.3;
`;

const ProductFeatures = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.4;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  .stars {
    color: #fbbf24;
  }
  
  .rating-text {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
  }
`;

const ProductFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #00d4ff;
`;

const AddToCartButton = styled.button`
  background: linear-gradient(135deg, #00d4ff, #0099cc);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem;
  
  .spinner {
    animation: spin 1s linear infinite;
    font-size: 2rem;
    color: #00d4ff;
  }
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 4rem;
  color: #ef4444;
  font-size: 1.1rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.1rem;
`;

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showSuccess, showError } = useNotification();
  
  const [filters, setFilters] = useState<ProductFilters>({
    page: 1,
    limit: 12,
    sort: 'newest',
  });
  
  const { data, isLoading, error } = useProducts(filters);

  const handleSearchChange = (search: string) => {
    setFilters(prev => ({ ...prev, search: search || undefined, page: 1 }));
  };

  const handleFilterChange = (key: keyof ProductFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleAddToCart = async (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    
    try {
      if (product.stockQuantity < 1) {
        showError('Product is out of stock');
        return;
      }
      
      addToCart(product, 1);
      showSuccess(`${product.name} added to cart!`);
    } catch (error: any) {
      showError(error.message || 'Failed to add item to cart');
    }
  };

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FontAwesomeIcon
          key={i}
          icon={faStar}
          style={{ 
            color: i <= rating ? '#fbbf24' : 'rgba(255, 255, 255, 0.3)' 
          }}
        />
      );
    }
    return stars;
  };

  if (isLoading) {
    return (
      <HomePage>
        <Container>
          <LoadingSpinner>
            <FontAwesomeIcon icon={faSpinner} className="spinner" />
          </LoadingSpinner>
        </Container>
      </HomePage>
    );
  }

  if (error) {
    return (
      <HomePage>
        <Container>
          <ErrorMessage>
            Failed to load products. Please try again later.
          </ErrorMessage>
        </Container>
      </HomePage>
    );
  }

  const products = data?.products || [];

  return (
    <HomePage>
      <Container>
        <HeroSection id="home">
          <HeroTitle>Fuel Your Fitness Journey</HeroTitle>
          <HeroSubtitle>
            Premium supplements and apparel to help you achieve your fitness goals. 
            Quality products, trusted by athletes worldwide.
          </HeroSubtitle>
        </HeroSection>

        <SearchSection>
          <SearchInput>
            <FontAwesomeIcon icon={faSearch} className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </SearchInput>
          
          <FilterSection>
            <Select
              value={filters.category || 'all'}
              onChange={(e) => handleFilterChange('category', e.target.value === 'all' ? undefined : e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="supplements">Supplements</option>
              <option value="apparel">Apparel</option>
              <option value="accessories">Accessories</option>
            </Select>
            
            <Select
              value={filters.sort || 'newest'}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="rating">Rating</option>
            </Select>
          </FilterSection>
        </SearchSection>

        {products.length === 0 ? (
          <EmptyState>
            No products found. Try adjusting your search or filters.
          </EmptyState>
        ) : (
          <>
            <section id="supplements">
              <ProductGrid>
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    onClick={() => handleProductClick(product._id)}
                  >
                    <ProductImage>
                      <img 
                        src={getImageUrl(product.image)} 
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src = '/assets/images/placeholder.jpg';
                        }}
                      />
                      <ProductBadge>{product.category}</ProductBadge>
                      <FavoriteButton onClick={(e) => e.stopPropagation()}>
                        <FontAwesomeIcon icon={faHeart} />
                      </FavoriteButton>
                    </ProductImage>
                    
                    <ProductInfo>
                      <ProductCategory>{product.category}</ProductCategory>
                      <ProductName>{product.name}</ProductName>
                      <ProductFeatures>
                        {product.features.slice(0, 2).join(' • ')}
                      </ProductFeatures>
                      
                      <ProductRating>
                        <div className="stars">
                          {renderStars(Math.round(product.ratings.average))}
                        </div>
                        <span className="rating-text">
                          ({product.ratings.count} reviews)
                        </span>
                      </ProductRating>
                      
                      <ProductFooter>
                        <ProductPrice>
                          {formatCurrency(product.price)}
                        </ProductPrice>
                        <AddToCartButton
                          onClick={(e) => handleAddToCart(product, e)}
                          disabled={product.stockQuantity < 1}
                        >
                          <FontAwesomeIcon icon={faShoppingCart} />
                          {product.stockQuantity < 1 ? 'Out of Stock' : 'Add to Cart'}
                        </AddToCartButton>
                      </ProductFooter>
                    </ProductInfo>
                  </ProductCard>
                ))}
              </ProductGrid>
            </>
          )}
        )
      </Container>
    </HomePage>
  );
};

export default HomePage;