import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import BrewQuestPage from './pages/BrewQuestPage';
import AnimindPage from './pages/AnimindPage';
import VerityPage from './pages/VerityPage';
import TeamViewerPage from './pages/TeamViewerPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/brewquest" element={<BrewQuestPage />} />
          <Route path="/work/animind" element={<AnimindPage />} />
          <Route path="/work/verity" element={<VerityPage />} />
          <Route path="/work/teamviewer" element={<TeamViewerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;