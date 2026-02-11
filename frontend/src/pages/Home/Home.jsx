import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { homeAPI, villageAPI, galleryAPI, getImageUrl } from '../../config/api';
import {
    ArrowRight,
    MapPin,
    Users,
    Landmark,
    Trees,
    Camera,
    Star
} from 'lucide-react';
import './Home.css';

import heroBg from '../../assets/bg.png';

const Home = () => {
    const [slides, setSlides] = useState([]);
    const [villageInfo, setVillageInfo] = useState(null);
    const [galleryPreview, setGalleryPreview] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [homeRes, villageRes, galleryRes] = await Promise.all([
                homeAPI.getAll(),
                villageAPI.get(),
                galleryAPI.getAll({ limit: 6 })
            ]);

            setSlides(homeRes.data.data || []);
            setVillageInfo(villageRes.data.data);
            setGalleryPreview(galleryRes.data.data?.photos || []);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const features = [
        { icon: Trees, title: 'Alam Asri', desc: 'Pemandangan alam yang memukau' },
        { icon: Users, title: 'Ramah Tamah', desc: 'Masyarakat yang hangat dan bersahabat' },
        { icon: Landmark, title: 'Budaya Kaya', desc: 'Warisan tradisi yang terjaga' },
        { icon: Star, title: 'Potensi Besar', desc: 'Berbagai potensi wisata dan ekonomi' },
    ];

    // Default slides if no data
    const defaultSlides = [
        {
            id: 1,
            title: 'Selamat Datang di Desa Naga Bosar',
            description: 'Desa yang asri dengan pemandangan alam yang memukau dan masyarakat yang ramah',
            image_path: null
        },
        {
            id: 2,
            title: 'Kearifan Lokal Budaya Batak',
            description: 'Menjaga warisan budaya leluhur dengan penuh kebanggaan',
            image_path: null
        },
        {
            id: 3,
            title: 'Potensi Wisata Alam',
            description: 'Nikmati keindahan alam pegunungan dan danau yang mempesona',
            image_path: null
        }
    ];

    const displaySlides = slides.length > 0 ? slides : defaultSlides;

    if (loading) {
        return (
            <div className="loading-overlay">
                <div className="spinner"></div>
                <p>Memuat...</p>
            </div>
        );
    }

    return (
        <div className="home-page">
            {/* Hero Section with Slider */}
            <section className="hero-section">
                <div className="hero-slider">
                    {displaySlides.slice(0, 1).map((slide) => (
                        <div
                            key={slide.id}
                            className="hero-slide active"
                            style={{
                                backgroundImage: `url(${heroBg})`
                            }}
                        >
                            <div className="hero-overlay"></div>
                            <div className="hero-content container">
                                <div className="hero-badge animate-fade-in">
                                    <MapPin size={14} />
                                    Sumatera Utara, Indonesia
                                </div>
                                <h1 className="hero-title animate-slide-up">{slide.title}</h1>
                                <p className="hero-description animate-slide-up">{slide.description}</p>
                                <div className="hero-actions animate-slide-up">
                                    <Link to="/galeri" className="btn btn-primary btn-lg">
                                        <Camera size={18} />
                                        Jelajahi Galeri
                                    </Link>
                                    <a href="#tentang" className="btn btn-secondary btn-lg">
                                        Pelajari Lebih Lanjut
                                        <ArrowRight size={18} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section section">
                <div className="container">
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="feature-icon">
                                    <feature.icon size={28} />
                                </div>
                                <h3>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="tentang" className="about-section section">
                <div className="container">
                    <div className="about-grid" style={{ gridTemplateColumns: '1fr' }}>
                        <div className="about-content">
                            <div className="section-label">Tentang Kami</div>
                            <h2>Mengenal Lebih Dekat {villageInfo?.name || 'Desa Naga Bosar'}</h2>

                            <p>
                                Desa Naga Bosar merupakan sebuah desa yang terletak di Kecamatan Pamatang Silimahuta, Kabupaten Simalungun, Provinsi Sumatera Utara. Desa ini dikenal sebagai sentra pertanian jeruk, karena sebagian besar masyarakatnya bermata pencaharian sebagai petani jeruk. Aktivitas perkebunan jeruk menjadi penopang utama perekonomian desa dan telah berlangsung secara turun-temurun. Meskipun bukan merupakan desa wisata, Desa Naga Bosar memiliki lingkungan alam yang asri serta budaya Batak yang masih dijaga dan dijalankan dalam kehidupan sehari-hari masyarakatnya..
                            </p>
                            <div className="about-stats">
                                <div className="stat-item">
                                    <span className="stat-number">200+</span>
                                    <span className="stat-label">Kepala Keluarga</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">1000+</span>
                                    <span className="stat-label">Penduduk</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">1000+</span>
                                    <span className="stat-label">Hektar Luas</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Preview Section */}
            <section className="gallery-preview-section section">
                <div className="container">
                    <div className="section-title">
                        <h2>Galeri Foto</h2>
                        <p>Momen-momen indah yang terekam dari Desa Naga Bosar</p>
                    </div>

                    <div className="gallery-preview-grid">
                        {galleryPreview.length > 0 ? (
                            galleryPreview.map((photo, index) => (
                                photo.image_path ? (
                                    <div
                                        key={photo.id}
                                        className="gallery-preview-item"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <img
                                            src={getImageUrl(photo.image_path)}
                                            alt={photo.title}
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.closest('.gallery-preview-item').style.display = 'none';
                                            }}
                                        />
                                        <div className="gallery-preview-overlay">
                                            <h4>{photo.title}</h4>
                                            <span className="badge badge-primary">{photo.category}</span>
                                        </div>
                                    </div>
                                ) : null
                            ))
                        ) : (
                            <div className="gallery-empty">
                                <Camera size={48} />
                                <p>Belum ada foto di galeri</p>
                            </div>
                        )}
                    </div>

                    <div className="gallery-preview-action">
                        <Link to="/galeri" className="btn btn-primary btn-lg">
                            Lihat Semua Foto
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Tertarik Berkunjung?</h2>
                        <p>Rasakan langsung keindahan alam dan kehangatan masyarakat Desa Naga Bosar</p>
                        <div className="cta-actions">
                            <a href={`mailto:${villageInfo?.email || 'admin@nagabosar.desa.id'}`} className="btn btn-primary btn-lg">
                                Hubungi Kami
                            </a>
                            <a
                                href="https://www.google.com/maps/place/Gereja+gkps+naga+bosar/@2.9729382,98.5379115,15z/data=!4m10!1m2!2m1!1sgkps+nagabosar!3m6!1s0x3031adc5fbe29265:0xead7109d6db5653!8m2!3d2.9742882!4d98.5527147!15sCg5na3BzIG5hZ2Fib3NhcloQIg5na3BzIG5hZ2Fib3NhcpIBBmNodXJjaJoBI0NoWkRTVWhOTUc5blMwVkpRMEZuU1VOcWNHRllYMlozRUFF4AEA-gEECAAQNw!16s%2Fg%2F11mk6n4d03?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoASAFQAw%3D%3D"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary btn-lg"
                            >
                                <MapPin size={18} />
                                Lihat Lokasi
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
