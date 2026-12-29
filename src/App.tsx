import { lazy, Suspense } from 'react';
import { VideoWorkspace } from './pages/VideoWorkspace';
import './App.css';

const ImagesPage = lazy(() => import('./pages/ImagesPage'));
const ComponentLibrary = lazy(() => import('./pages/ComponentLibrary'));

export default function App() {
  if (window.location.pathname === '/images')
    return (
      <Suspense
        fallback={
          <div className="preview-message" role="status">
            Loading images…
          </div>
        }
      >
        <ImagesPage />
      </Suspense>
    );
  if (window.location.pathname === '/components')
    return (
      <Suspense
        fallback={
          <div className="preview-message" role="status">
            Loading the component library…
          </div>
        }
      >
        <ComponentLibrary />
      </Suspense>
    );
  const format =
    window.location.pathname === '/youtube' ? 'youtube' : 'instagram';
  return <VideoWorkspace format={format} />;
}
