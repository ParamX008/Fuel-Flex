import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEye, 
  faEyeSlash, 
  faSpinner,
  faCheckCircle,
  faTimesCircle
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../components/Notifications/NotificationProvider';
import { calculatePasswordStrength, isValidEmail } from '../utils/helpers';

const AuthContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const AuthCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 3rem;
  width: 100%;
  max-width: 450px;
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
`;

const AuthHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const AuthTitle = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #00d4ff, #7777c6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const AuthSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 1rem;
`;

const AuthToggle = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 0.25rem;
  margin-bottom: 2rem;
`;

const ToggleButton = styled.button<{ active: boolean }>`
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 10px;
  background: ${props => props.active 
    ? 'linear-gradient(135deg, #00d4ff, #0099cc)' 
    : 'transparent'};
  color: ${props => props.active ? '#fff' : 'rgba(255, 255, 255, 0.7)'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    color: #fff;
  }
`;

const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
`;

const InputWrapper = styled.div`
  position: relative;
`;

const Input = styled.input<{ hasError?: boolean }>`
  width: 100%;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid ${props => props.hasError 
    ? 'rgba(239, 68, 68, 0.5)' 
    : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 12px;
  color: #fff;
  font-size: 1rem;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
  
  &:focus {
    border-color: #00d4ff;
    box-shadow: 0 0 0 3px rgba(0, 212, 255, 0.1);
    outline: none;
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: color 0.3s ease;
  
  &:hover {
    color: rgba(255, 255, 255, 0.9);
  }
`;

const PasswordStrength = styled.div<{ score: number }>`
  display: flex;
  gap: 0.25rem;
  margin-top: 0.5rem;
  
  .strength-bar {
    flex: 1;
    height: 4px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
    overflow: hidden;
    
    &.active {
      background: ${props => {
        if (props.score <= 2) return '#ef4444';
        if (props.score <= 4) return '#f59e0b';
        return '#10b981';
      }};
    }
  }
`;

const PasswordStrengthText = styled.div<{ score: number }>`
  font-size: 0.8rem;
  margin-top: 0.25rem;
  color: ${props => {
    if (props.score <= 2) return '#ef4444';
    if (props.score <= 4) return '#f59e0b';
    return '#10b981';
  }};
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #00d4ff, #0099cc);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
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

const ForgotPassword = styled.button`
  background: none;
  border: none;
  color: #00d4ff;
  text-align: center;
  cursor: pointer;
  font-size: 0.9rem;
  margin-top: 1rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: #0099cc;
  }
`;

interface FormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

interface FormErrors {
  [key: string]: string;
}

export const AuthPage: React.FC = () => {
  const { login, register, isLoading, error: authError } = useAuth();
  const { showSuccess, showError } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isSignIn, setIsSignIn] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, feedback: '' });

  const from = (location.state as any)?.from?.pathname || '/';

  useEffect(() => {
    if (formData.password) {
      setPasswordStrength(calculatePasswordStrength(formData.password));
    }
  }, [formData.password]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!isSignIn && !formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isSignIn && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isSignIn && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      if (isSignIn) {
        await login(formData.email, formData.password);
        showSuccess('Welcome back!');
        navigate(from, { replace: true });
      } else {
        await register(formData.fullName, formData.email, formData.password, formData.phone);
        showSuccess('Account created successfully!');
        navigate(from, { replace: true });
      }
    } catch (error: any) {
      showError(error.message);
    }
  };

  const renderPasswordStrength = () => {
    if (!formData.password || isSignIn) return null;

    const bars = Array.from({ length: 6 }, (_, i) => (
      <div
        key={i}
        className={`strength-bar ${i < passwordStrength.score ? 'active' : ''}`}
      />
    ));

    return (
      <>
        <PasswordStrength score={passwordStrength.score}>
          {bars}
        </PasswordStrength>
        <PasswordStrengthText score={passwordStrength.score}>
          {passwordStrength.feedback}
        </PasswordStrengthText>
      </>
    );
  };

  return (
    <AuthContainer>
      <AuthCard>
        <AuthHeader>
          <AuthTitle>{isSignIn ? 'Welcome Back' : 'Create Account'}</AuthTitle>
          <AuthSubtitle>
            {isSignIn 
              ? 'Sign in to access your account' 
              : 'Join us and start your fitness journey'
            }
          </AuthSubtitle>
        </AuthHeader>

        <AuthToggle>
          <ToggleButton 
            type="button"
            active={isSignIn} 
            onClick={() => setIsSignIn(true)}
          >
            Sign In
          </ToggleButton>
          <ToggleButton 
            type="button"
            active={!isSignIn} 
            onClick={() => setIsSignIn(false)}
          >
            Sign Up
          </ToggleButton>
        </AuthToggle>

        <AuthForm onSubmit={handleSubmit}>
          {!isSignIn && (
            <FormGroup>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleInputChange}
                hasError={!!errors.fullName}
              />
              {errors.fullName && (
                <ErrorMessage>
                  <FontAwesomeIcon icon={faTimesCircle} />
                  {errors.fullName}
                </ErrorMessage>
              )}
            </FormGroup>
          )}

          <FormGroup>
            <Label htmlFor="email">Email Address</Label>
            <Input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              hasError={!!errors.email}
            />
            {errors.email && (
              <ErrorMessage>
                <FontAwesomeIcon icon={faTimesCircle} />
                {errors.email}
              </ErrorMessage>
            )}
          </FormGroup>

          {!isSignIn && (
            <FormGroup>
              <Label htmlFor="phone">Phone Number (Optional)</Label>
              <Input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </FormGroup>
          )}

          <FormGroup>
            <Label htmlFor="password">Password</Label>
            <InputWrapper>
              <Input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                hasError={!!errors.password}
              />
              <PasswordToggle
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </PasswordToggle>
            </InputWrapper>
            {errors.password && (
              <ErrorMessage>
                <FontAwesomeIcon icon={faTimesCircle} />
                {errors.password}
              </ErrorMessage>
            )}
            {renderPasswordStrength()}
          </FormGroup>

          {!isSignIn && (
            <FormGroup>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <InputWrapper>
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  hasError={!!errors.confirmPassword}
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} />
                </PasswordToggle>
              </InputWrapper>
              {errors.confirmPassword && (
                <ErrorMessage>
                  <FontAwesomeIcon icon={faTimesCircle} />
                  {errors.confirmPassword}
                </ErrorMessage>
              )}
            </FormGroup>
          )}

          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? (
              <FontAwesomeIcon icon={faSpinner} className="fa-spin" />
            ) : (
              <FontAwesomeIcon icon={faCheckCircle} />
            )}
            {isLoading ? 'Please wait...' : (isSignIn ? 'Sign In' : 'Create Account')}
          </SubmitButton>

          {isSignIn && (
            <ForgotPassword type="button">
              Forgot your password?
            </ForgotPassword>
          )}
        </AuthForm>
      </AuthCard>
    </AuthContainer>
  );
};

export default AuthPage;