import { Component, type ReactNode } from 'react';

export class PreviewBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="preview-message" role="alert">
          The 3D preview could not start. Check that browser hardware
          acceleration is available, then reload the page.
        </div>
      );
    }
    return this.props.children;
  }
}
