'use client';

import type { ErrorInfo, ReactNode } from 'react';
import { Component } from 'react';

import { ErrorScreen } from '@/components/ErrorScreen';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (process.env.NODE_ENV === 'development') {
      console.error('Game crashed:', error, errorInfo);
    }
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorScreen
          errors={['An unexpected error occurred']}
          onRetry={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}

export { ErrorBoundary };
export type { Props as ErrorBoundaryProps };
