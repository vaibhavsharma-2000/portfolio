import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import Home from './pages/Home';
import BrewQuestPage from './pages/BrewQuestPage';
import AnimindPage from './pages/AnimindPage';
import VerityPage from './pages/VerityPage';
import TeamViewerPage from './pages/TeamViewerPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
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