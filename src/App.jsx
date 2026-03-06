import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { PhoneCall } from 'lucide-react'; 
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToolDetailsPage from './pages/ToolDetailsPage';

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
      
      </Routes>

      <Footer />

     
    </div>
  );
}

export default App;