import React, { Component, ReactNode } from 'react';
import { Language } from '../types';

interface Props {
  children: ReactNode;
  lang?: Language;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error Boundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const lang = this.props.lang || 'en';
      
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">
                {lang === 'en' ? 'Something went wrong' : '出错了'}
              </h1>
              <p className="text-slate-600 mb-8">
                {lang === 'en' 
                  ? 'We encountered an unexpected error. Please try refreshing the page.' 
                  : '我们遇到了意外错误。请尝试刷新页面。'}
              </p>
            </div>
            
            <button
              onClick={this.handleReload}
              className="bg-indigo-600 text-white px-8 py-3 rounded-sm hover:bg-indigo-700 transition-colors font-semibold"
            >
              {lang === 'en' ? 'Reload Page' : '重新加载页面'}
            </button>
            
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="mt-8 text-left bg-slate-900 text-slate-200 p-4 rounded-sm text-xs overflow-auto">
                <p className="font-bold mb-2">Error Details (Development Only):</p>
                <pre>{this.state.error.toString()}</pre>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
