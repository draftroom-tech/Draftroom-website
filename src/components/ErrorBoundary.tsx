import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-dr-bg relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dr-accent/30 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-dr-accent2/25 rounded-full blur-[140px] animate-pulse-slower" />
          </div>

          <div className="text-center relative z-10 px-4 max-w-2xl">
            <h1 className="mb-6 text-6xl md:text-7xl font-heading uppercase text-gradient glow-text">
              Oops!
            </h1>
            <p className="mb-4 text-xl md:text-2xl text-dr-text">Something went wrong</p>
            <p className="mb-8 text-base text-dr-muted">
              We're sorry for the inconvenience. Please try refreshing the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-8 py-4 bg-gradient-to-r from-dr-accent to-dr-accent2 text-white font-heading text-sm tracking-wider uppercase rounded-full hover:shadow-glow-lg transition-all duration-300 hover:scale-105"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}


