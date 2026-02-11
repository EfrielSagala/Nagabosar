import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    Home,
    Images,
    Upload,
    Menu,
    X,
    LogOut,
    User,
    MapPin
} from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onLoginRequired }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { isAuthenticated, admin, logout } = useAuth();

    const menuItems = [
        { path: '/', label: 'Beranda', icon: Home },
        { path: '/galeri', label: 'Galeri', icon: Images },
        { path: '/upload', label: 'Upload Foto', icon: Upload, protected: true },
    ];

    const handleNavClick = (item, e) => {
        if (item.protected && !isAuthenticated) {
            e.preventDefault();
            onLoginRequired?.();
        } else {
            setIsMenuOpen(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container container">
                {/* Logo */}
                <Link to="/" className="navbar-brand">
                    <div className="navbar-logo">
                        <MapPin className="logo-icon" />
                    </div>
                    <div className="navbar-brand-text">
                        <span className="brand-name">Desa Naga Bosar</span>
                        <span className="brand-tagline">Sumatera Utara</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="navbar-menu">
                    <ul className="navbar-nav">
                        {menuItems.map((item) => (
                            <li key={item.path} className="nav-item">
                                <Link
                                    to={item.path}
                                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                                    onClick={(e) => handleNavClick(item, e)}
                                >
                                    <item.icon className="nav-icon" />
                                    <span>{item.label}</span>
                                    {item.protected && !isAuthenticated && (
                                        <span className="nav-badge">🔒</span>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Auth Section */}
                    {isAuthenticated ? (
                        <div className="navbar-auth">
                            <div className="admin-info">
                                <User className="admin-icon" />
                                <span>{admin?.name || 'Admin'}</span>
                            </div>
                            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                                <LogOut size={16} />
                                Keluar
                            </button>
                        </div>
                    ) : null}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="navbar-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                <div className={`navbar-mobile ${isMenuOpen ? 'open' : ''}`}>
                    <ul className="navbar-nav-mobile">
                        {menuItems.map((item) => (
                            <li key={item.path} className="nav-item-mobile">
                                <Link
                                    to={item.path}
                                    className={`nav-link-mobile ${location.pathname === item.path ? 'active' : ''}`}
                                    onClick={(e) => handleNavClick(item, e)}
                                >
                                    <item.icon className="nav-icon" />
                                    <span>{item.label}</span>
                                    {item.protected && !isAuthenticated && (
                                        <span className="nav-badge">🔒</span>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {isAuthenticated && (
                        <div className="mobile-auth">
                            <div className="admin-info">
                                <User className="admin-icon" />
                                <span>{admin?.name || 'Admin'}</span>
                            </div>
                            <button className="btn btn-ghost" onClick={handleLogout}>
                                <LogOut size={16} />
                                Keluar
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Overlay */}
            {isMenuOpen && (
                <div
                    className="navbar-overlay"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}
        </nav>
    );
};

export default Navbar;
