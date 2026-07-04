import { Component } from 'react';

/**
 * Wraps the WebGL canvases. If a device can't create a WebGL context (or the
 * scene throws), we render `fallback` instead of crashing the whole page.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    // eslint-disable-next-line no-console
    console.warn('[3D] scene failed, showing fallback:', err?.message);
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
