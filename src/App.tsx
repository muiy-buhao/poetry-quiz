
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import Practice from './pages/Practice';
import ChoicePractice from './pages/ChoicePractice';
import Library from './pages/Library';
import WrongQuestions from './pages/WrongQuestions';
import Layout from './components/Layout';
import { useStore } from './hooks/useStore';

export default function App() {
  const loadFromStorage = useStore((state) => state.loadFromStorage);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/choice" element={<ChoicePractice />} />
          <Route path="/library" element={<Library />} />
          <Route path="/wrong" element={<WrongQuestions />} />
        </Routes>
      </Layout>
    </Router>
  );
}
