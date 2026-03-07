import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { PhoneCall } from 'lucide-react'; 
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToolDetailsPage from './pages/ToolDetailsPage';
import MissionPage from './pages/MissionPage';
import ImpactPage from './pages/ImpactPage';
import ToolsPage from './pages/ToolPage';
import PodcastPage from './pages/PodcastPage';
import NewsPage from './pages/NewsPage';

// ✅ ScrollToTop
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}



function App() {
  return (
    <div className="relative min-h-screen">
      <ScrollToTop />
      
      <Navbar />

      {/* Le corps de la page */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/outil/:id" element={<ToolDetailsPage />} />
        <Route path="/notre-mission" element={<MissionPage />} />
        <Route path="/notre-impact" element={<ImpactPage />} />
        <Route path="/outils-ateliers" element={<ToolsPage />} />
        <Route path="/podcast" element={<PodcastPage />} />
        <Route path="/actualites" element={<NewsPage />} />
      
      </Routes>

      <Footer />

     
    </div>
  );
}

export default App;