import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import ErrorBoundary from './components/ErrorBoundary';
import LazyToaster from './components/LazyToaster';
import ScrollManager from './components/ScrollManager';

const loadMotionFeatures = () =>
  import('./utils/motionFeatures').then((res) => res.default);

function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.key}>
      <ScrollManager />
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
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const routeFallback = (
  <div className="min-h-screen bg-dark" role="status" aria-label="Loading page" />
);

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Router>
          <LazyToaster />
          <AppRoutes />
        </Router>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;