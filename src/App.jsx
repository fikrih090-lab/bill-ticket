import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Lapor from './pages/Lapor';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Faq from './pages/Faq';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const AppLayout = () => {
  const location = useLocation();
  const isFullScreen = location.pathname.startsWith('/admin') || location.pathname === '/login';

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isFullScreen && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/lapor" element={<Lapor />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </main>
      {!isFullScreen && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
