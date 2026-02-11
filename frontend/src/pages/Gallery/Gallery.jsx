import { useEffect, useState } from 'react';
import { galleryAPI, getImageUrl } from '../../config/api';
import {
    Camera,
    Filter,
    X,
    ChevronLeft,
    ChevronRight,
    ZoomIn,
    Calendar,
    Tag,
    Trash2
} from 'lucide-react';
import './Gallery.css';

const Gallery = () => {
    const [photos, setPhotos] = useState([]);
    const [categories, setCategories] = useState(['Semua']);
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const [loading, setLoading] = useState(true);
    const [lightbox, setLightbox] = useState({ isOpen: false, index: 0 });
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('admin_token');
        setIsAdmin(!!token);
        fetchPhotos();
    }, [selectedCategory]);

    const fetchPhotos = async () => {
        setLoading(true);
        try {
            const params = selectedCategory !== 'Semua' ? { category: selectedCategory } : {};
            const response = await galleryAPI.getAll(params);
            setPhotos(response.data.data?.photos || []);
            if (response.data.data?.categories) {
                setCategories(response.data.data.categories);
            }
        } catch (error) {
            console.error('Failed to fetch photos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (window.confirm('Apakah Anda yakin ingin menghapus foto ini?')) {
            try {
                await galleryAPI.delete(id);
                setPhotos(photos.filter(p => p.id !== id));
            } catch (error) {
                console.error('Failed to delete photo:', error);
                alert('Gagal menghapus foto');
            }
        }
    };

    const openLightbox = (index) => {
        setLightbox({ isOpen: true, index });
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightbox({ isOpen: false, index: 0 });
        document.body.style.overflow = 'auto';
    };

    const nextPhoto = () => {
        setLightbox(prev => ({
            ...prev,
            index: (prev.index + 1) % photos.length
        }));
    };

    const prevPhoto = () => {
        setLightbox(prev => ({
            ...prev,
            index: (prev.index - 1 + photos.length) % photos.length
        }));
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!lightbox.isOpen) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextPhoto();
            if (e.key === 'ArrowLeft') prevPhoto();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightbox.isOpen, photos.length]);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <div className="gallery-page">
            {/* Header */}
            <section className="gallery-header">
                <div className="container">
                    <div className="gallery-header-content">
                        <h1>Galeri Foto</h1>
                        <p>Kumpulan momen indah dari Desa Naga Bosar</p>
                    </div>
                </div>
                <div className="header-wave">
                    <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
                        <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z" fill="currentColor" />
                    </svg>
                </div>
            </section>

            {/* Filter */}
            <section className="gallery-filter-section">
                <div className="container">
                    <div className="gallery-filter">
                        <div className="filter-label">
                            <Filter size={18} />
                            <span>Filter:</span>
                        </div>
                        <div className="filter-buttons">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="gallery-content section">
                <div className="container">
                    {loading ? (
                        <div className="gallery-loading">
                            <div className="spinner"></div>
                            <p>Memuat foto...</p>
                        </div>
                    ) : photos.length > 0 ? (
                        <>
                            <div className="gallery-stats">
                                <span>{photos.length} foto ditemukan</span>
                            </div>
                            <div className="gallery-grid">
                                {photos.map((photo, index) => (
                                    photo.image_path ? (
                                        <div
                                            key={photo.id}
                                            className="gallery-item"
                                            onClick={() => openLightbox(index)}
                                            style={{ animationDelay: `${index * 0.05}s` }}
                                        >
                                            <div className="gallery-item-image">
                                                <img
                                                    src={getImageUrl(photo.image_path)}
                                                    alt={photo.title}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.target.closest('.gallery-item').style.display = 'none';
                                                    }}
                                                />
                                                <div className="gallery-item-overlay">
                                                    <ZoomIn size={24} />
                                                    {isAdmin && (
                                                        <button
                                                            className="delete-btn"
                                                            onClick={(e) => handleDelete(e, photo.id)}
                                                            title="Hapus Foto"
                                                        >
                                                            <Trash2 size={20} />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="gallery-item-info">
                                                <h3>{photo.title}</h3>
                                                <div className="gallery-item-meta">
                                                    <span className="badge badge-primary">{photo.category}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : null
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="gallery-empty">
                            <Camera size={64} />
                            <h3>Belum Ada Foto</h3>
                            <p>Galeri masih kosong. Foto-foto akan muncul di sini setelah admin mengunggahnya.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Lightbox */}
            {lightbox.isOpen && photos[lightbox.index] && (
                <div className="lightbox" onClick={closeLightbox}>
                    <button className="lightbox-close" onClick={closeLightbox}>
                        <X size={24} />
                    </button>

                    <button
                        className="lightbox-nav lightbox-prev"
                        onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
                    >
                        <ChevronLeft size={32} />
                    </button>

                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <div className="lightbox-image">
                            <img
                                src={getImageUrl(photos[lightbox.index].image_path)}
                                alt={photos[lightbox.index].title}
                            />
                        </div>
                        <div className="lightbox-info">
                            <h3>{photos[lightbox.index].title}</h3>
                            {photos[lightbox.index].description && (
                                <p>{photos[lightbox.index].description}</p>
                            )}
                            <div className="lightbox-meta">
                                <span>
                                    <Tag size={14} />
                                    {photos[lightbox.index].category}
                                </span>
                                <span>
                                    <Calendar size={14} />
                                    {formatDate(photos[lightbox.index].created_at)}
                                </span>
                            </div>
                            <div className="lightbox-counter">
                                {lightbox.index + 1} / {photos.length}
                            </div>
                        </div>
                    </div>

                    <button
                        className="lightbox-nav lightbox-next"
                        onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
                    >
                        <ChevronRight size={32} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default Gallery;
