import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import Home from './pages/Home';
import NotFoundPage from './pages/NotFoundPage';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollManager from './components/ScrollManager';

const loadMotionFeatures = () =>
  import('./utils/motionFeatures').then((res) => res.default);

function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.key}>
      <Suspense fallback={routeFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/brewquest" element={<BrewQuestPage />} />
          <Route path="/work/animind" element={<AnimindPage />} />
          <Route path="/work/verity" element={<VerityPage />} />
          <Route path="/work/teamviewer" element={<TeamViewerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

const BrewQuestPage = lazy(() => import('./pages/BrewQuestPage'));
const AnimindPage = lazy(() => import('./pages/AnimindPage'));
const VerityPage = lazy(() => import('./pages/VerityPage'));
const TeamViewerPage = lazy(() => import('./pages/TeamViewerPage'));

const routeFallback = (
  <div className="min-h-screen bg-dark" role="status" aria-label="Loading page" />
);

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Router>
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'rgba(22, 22, 24, 0.96)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#f4f4f5',
                borderRadius: '14px',
                backdropFilter: 'blur(12px)',
              },
            }}
          />
          <ScrollManager />
          <AppRoutes />
        </Router>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;