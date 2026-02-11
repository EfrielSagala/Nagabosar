import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import LoginModal from './components/LoginModal/LoginModal';
import Home from './pages/Home/Home';
import Gallery from './pages/Gallery/Gallery';
import Upload from './pages/Upload/Upload';
import './index.css';

// App content with routing
const AppContent = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLoginRequired = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    } else {
      navigate('/upload');
    }
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    navigate('/upload');
  };

  return (
    <div className="app">
      <Navbar onLoginRequired={handleLoginRequired} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
      </main>

      <Footer />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => {
          setShowLoginModal(false);
          if (isAuthenticated) {
            navigate('/upload');
          }
        }}
      />
    </div>
  );
};

// Main App with providers
function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
