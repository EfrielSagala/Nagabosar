import { useEffect, useState } from 'react';
import { villageAPI } from '../../config/api';
import {
    MapPin,
    Phone,
    Mail,
    Facebook,
    Instagram,
    Twitter,
    Heart,
    ExternalLink
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const [villageInfo, setVillageInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVillageInfo();
    }, []);

    const fetchVillageInfo = async () => {
        try {
            const response = await villageAPI.get();
            setVillageInfo(response.data.data);
        } catch (error) {
            console.error('Failed to fetch village info:', error);
        } finally {
            setLoading(false);
        }
    };

    const currentYear = new Date().getFullYear();

    if (loading) {
        return (
            <footer className="footer">
                <div className="container">
                    <div className="footer-skeleton">
                        <div className="skeleton" style={{ height: '200px' }} />
                    </div>
                </div>
            </footer>
        );
    }

    return (
        <footer className="footer">
            {/* Wave Decoration */}
            <div className="footer-wave">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                    <path
                        d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="footer-content">
                <div className="container">
                    <div className="footer-grid">
                        {/* Village Info */}
                        <div className="footer-section footer-about">
                            <div className="footer-brand">
                                <div className="footer-logo">
                                    <MapPin className="logo-icon" />
                                </div>
                                <div>
                                    <h3>{villageInfo?.name || 'Desa Naga Bosar'}</h3>
                                    <span>Sumatera Utara, Indonesia</span>
                                </div>
                            </div>
                            <p className="footer-description">
                                {villageInfo?.description ||
                                    'Desa yang asri dengan pemandangan alam yang memukau, kaya akan budaya dan tradisi yang masih terjaga hingga saat ini.'}
                            </p>

                            {/* Social Links */}
                            <div className="social-links">
                                {villageInfo?.social_facebook && (
                                    <a
                                        href={villageInfo.social_facebook}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                        aria-label="Facebook"
                                    >
                                        <Facebook size={18} />
                                    </a>
                                )}
                                {villageInfo?.social_instagram && (
                                    <a
                                        href={villageInfo.social_instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                        aria-label="Instagram"
                                    >
                                        <Instagram size={18} />
                                    </a>
                                )}
                                {villageInfo?.social_twitter && (
                                    <a
                                        href={villageInfo.social_twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                        aria-label="Twitter"
                                    >
                                        <Twitter size={18} />
                                    </a>
                                )}
                                {!villageInfo?.social_facebook && !villageInfo?.social_instagram && !villageInfo?.social_twitter && (
                                    <>
                                        <a href="#" className="social-link" aria-label="Facebook">
                                            <Facebook size={18} />
                                        </a>
                                        <a href="#" className="social-link" aria-label="Instagram">
                                            <Instagram size={18} />
                                        </a>
                                        <a href="#" className="social-link" aria-label="Twitter">
                                            <Twitter size={18} />
                                        </a>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="footer-section">
                            <h4>Menu Cepat</h4>
                            <ul className="footer-links">
                                <li><a href="/">Beranda</a></li>
                                <li><a href="/galeri">Galeri Foto</a></li>
                                <li><a href="#tentang">Tentang Kami</a></li>
                                <li><a href="#potensi">Potensi Desa</a></li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="footer-section">
                            <h4>Kontak Kami</h4>
                            <ul className="footer-contact">
                                <li>
                                    <MapPin className="contact-icon" />
                                    <span>{villageInfo?.address || 'Alamat belum diatur'}</span>
                                </li>
                                {villageInfo?.phone && (
                                    <li>
                                        <Phone className="contact-icon" />
                                        <a href={`tel:${villageInfo.phone}`}>{villageInfo.phone}</a>
                                    </li>
                                )}
                                {villageInfo?.email && (
                                    <li>
                                        <Mail className="contact-icon" />
                                        <a href={`mailto:${villageInfo.email}`}>{villageInfo.email}</a>
                                    </li>
                                )}
                            </ul>
                        </div>

                        {/* Map / Embed Placeholder */}
                        <div className="footer-section footer-map">
                            <h4>Lokasi</h4>
                            <div className="map-placeholder">
                                <MapPin className="map-icon" />
                                <p>Lihat di Peta</p>
                                <a
                                    href="https://www.google.com/maps/place/Gereja+gkps+naga+bosar/@2.9729382,98.5379115,15z/data=!4m10!1m2!2m1!1sgkps+nagabosar!3m6!1s0x3031adc5fbe29265:0xead7109d6db5653!8m2!3d2.9742882!4d98.5527147!15sCg5na3BzIG5hZ2Fib3NhcloQIg5na3BzIG5hZ2Fib3NhcpIBBmNodXJjaJoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VOcWNHRllYMlozRUFF4AEA-gEECAAQNw!16s%2Fg%2F11mk6n4d03?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="map-link"
                                >
                                    <ExternalLink size={14} />
                                    Google Maps
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <p>
                            © {currentYear} <strong>{villageInfo?.name || 'Desa Naga Bosar'}</strong>.
                            Seluruh hak cipta dilindungi.
                        </p>
                        <p className="made-with">
                            Dibuat dengan <Heart className="heart-icon" size={14} /> untuk kemajuan desa
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
