import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

/**
 * Reusable React ErrorBoundary that isolates runtime UI or WebGL errors
 * cleanly so navigation and sibling sections keep operating smoothly.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error occurred.'
    };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('UI ErrorBoundary caught:', error);
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: '' });
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      const label = this.props.label || 'Engineering Module';
      return (
        <div className="my-6 rounded-3xl bg-rose-500/[0.06] dark:bg-rose-500/[0.09] p-6 sm:p-8 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-rose-500/15 text-rose-500 mb-3">
            <AlertTriangle size={20} />
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#1E2025] dark:text-[#F8F9FA]">
            {label} Encountered an Exception
          </h3>
          <p className="text-xs text-zinc-600 dark:text-[#F8F9FA]/70 mt-1.5 mb-5 font-mono break-words">
            {this.state.errorMessage}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D3AE36] hover:bg-[#C29F2F] text-[#12151C] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RotateCcw size={13} />
              Reload Module
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-[#1E2025] dark:text-[#F8F9FA] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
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
