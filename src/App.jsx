import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import BrewQuestPage from './pages/BrewQuestPage';
import AnimindPage from './pages/AnimindPage';
import VerityPage from './pages/VerityPage';
import TeamViewerPage from './pages/TeamViewerPage';
import NotFoundPage from './pages/NotFoundPage';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollManager from './components/ScrollManager';

function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.key}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/brewquest" element={<BrewQuestPage />} />
        <Route path="/work/animind" element={<AnimindPage />} />
        <Route path="/work/verity" element={<VerityPage />} />
        <Route path="/work/teamviewer" element={<TeamViewerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollManager />
        <AppRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;