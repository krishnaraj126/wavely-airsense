import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBoundary from '../components/ErrorBoundary';

const ThrowingComponent = () => {
  throw new Error('Simulated runtime error for test');
};

const WorkingComponent = () => (
  <div>Normal View Loaded</div>
);

describe('ErrorBoundary Component Tests', () => {
  it('should render children when there are no errors', () => {
    render(
      <ErrorBoundary>
        <WorkingComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('Normal View Loaded')).toBeInTheDocument();
  });

  it('should catch runtime exceptions and render recovery UI', () => {
    // Suppress console.error during deliberate error test
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText(/Telemetry Interface Recovered/i)).toBeInTheDocument();
    expect(screen.getByText(/Simulated runtime error for test/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Restore View/i })).toBeInTheDocument();

    spy.mockRestore();
  });
});
