import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/**
 * Enterprise React Error Boundary
 * Catches JavaScript errors anywhere in the child component tree,
 * logs error telemetry, and renders a fallback UI instead of crashing.
 * 
 * @author Wavely Technologies
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log error diagnostics to client telemetry console
    console.error('Wavely AirSense Caught Runtime Exception:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div 
          role="alert" 
          aria-live="assertive"
          style={{
            minHeight: '400px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            textAlign: 'center',
            background: 'var(--bg-card)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: 'var(--radius-lg)',
            margin: '2rem auto',
            maxWidth: '650px',
            boxShadow: 'var(--shadow-card)'
          }}
        >
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F87171',
            marginBottom: '1.25rem'
          }}>
            <AlertTriangle size={32} />
          </div>

          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Telemetry Interface Recovered
          </h2>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
            An unexpected visual rendering exception was safely intercepted by the Wavely AirSense Error Boundary. Your air quality connection remains intact.
          </p>

          {this.state.error && (
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              fontSize: '0.76rem',
              color: '#FCA5A5',
              fontFamily: 'var(--font-mono)',
              marginBottom: '1.5rem',
              textAlign: 'left',
              width: '100%',
              overflowX: 'auto'
            }}>
              {this.state.error.toString()}
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={this.handleReset}
              className="btn btn-primary"
              style={{ padding: '0.6rem 1.25rem' }}
            >
              <RefreshCw size={15} />
              <span>Restore View</span>
            </button>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-secondary"
              style={{ padding: '0.6rem 1.25rem' }}
            >
              <Home size={15} />
              <span>Reload AirSense</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
