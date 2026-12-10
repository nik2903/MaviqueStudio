import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application error boundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[320px] flex flex-col items-center justify-center px-6 py-16 text-center bg-white dark:bg-[#0E0E11] text-[#141414] dark:text-[#F5F5F7]">
          <h2 className="font-display font-extrabold text-[26px] tracking-[-0.02em]">
            Something went wrong
          </h2>
          <p className="mt-2 max-w-[440px] text-[16px] text-[#4A5058] dark:text-[#A8B0BA]">
            We couldn&apos;t load this section right now. Please refresh the page to try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[15px] px-5 py-2.5 rounded-[10px] shadow-[3px_3px_0px_#F85633] cursor-pointer"
          >
            Refresh page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
