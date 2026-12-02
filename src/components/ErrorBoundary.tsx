import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/** Keeps a runtime error from blanking the whole page. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center text-snow">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-aqua">Something broke</p>
        <h1 className="font-display text-5xl font-medium tracking-[-0.01em]">
          This page hit an error.
        </h1>
        <p className="max-w-sm leading-relaxed text-mist">A quick reload usually fixes it.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-aqua">
          Reload the page
        </button>
      </div>
    );
  }
}
