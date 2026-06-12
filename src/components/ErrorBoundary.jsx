import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-12 max-w-xl rounded-lg border border-rose-200 bg-rose-50 p-6 text-rose-950 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-100">
          <h1 className="text-2xl font-semibold">Something needs attention</h1>
          <p className="mt-2">Please refresh the page or return to the home page.</p>
        </div>
      );
    }

    return this.props.children;
  }
}