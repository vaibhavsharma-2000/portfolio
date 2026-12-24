import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MotionConfig as MotionReactConfig } from 'motion/react';
import Home from './pages/Home';
import BrewQuestPage from './pages/BrewQuestPage';
import AnimindPage from './pages/AnimindPage';
import VerityPage from './pages/VerityPage';
import TeamViewerPage from './pages/TeamViewerPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MotionReactConfig reducedMotion="user">
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/brewquest" element={<BrewQuestPage />} />
            <Route path="/work/animind" element={<AnimindPage />} />
            <Route path="/work/verity" element={<VerityPage />} />
            <Route path="/work/teamviewer" element={<TeamViewerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Router>
      </MotionReactConfig>
    </MotionConfig>
  );
}

export default App;