import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  silent?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches runtime/WebGL/lazy-chunk errors gracefully so the portfolio
 * remains usable even if an optional 3D or lazy-loaded view fails.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (!this.props.silent) {
      console.error('Portfolio boundary caught error:', error, info.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }
      return (
        <div className="mx-auto my-12 max-w-xl rounded-2xl border border-[#4A2632] bg-[#2A0B16] p-6 text-center text-[#F4EBDD]">
          <p className="font-display text-lg font-bold">Section temporarily unavailable</p>
          <p className="mt-2 text-sm text-[#E6D8C8]">
            Please refresh the page to reload this view.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
