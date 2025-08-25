import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FormInput } from './FormInput';

describe('FormInput Component', () => {
  test('renders input with label', () => {
    render(<FormInput label="Email" name="email" />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  test('renders input with placeholder', () => {
    render(<FormInput label="Email" name="email" placeholder="Enter your email" />);
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
  });

  test('calls onChange handler when input value changes', () => {
    const handleChange = jest.fn();
    render(<FormInput label="Email" name="email" onChange={handleChange} />);
    
    const input = screen.getByLabelText(/email/i);
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  test('displays error message when error prop is provided', () => {
    const errorMessage = 'Email is required';
    render(<FormInput label="Email" name="email" error={errorMessage} />);
    
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toHaveClass('border-red-500');
  });

  test('applies fullWidth class when fullWidth prop is true', () => {
    render(<FormInput label="Email" name="email" fullWidth />);
    
    const inputContainer = screen.getByLabelText(/email/i).parentElement;
    expect(inputContainer).toHaveClass('w-full');
  });

  test('renders input with correct type', () => {
    render(<FormInput label="Password" name="password" type="password" />);
    
    const input = screen.getByLabelText(/password/i);
    expect(input).toHaveAttribute('type', 'password');
  });
});