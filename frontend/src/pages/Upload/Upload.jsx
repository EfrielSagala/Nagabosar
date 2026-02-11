import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { galleryAPI } from '../../config/api';
import {
    Upload as UploadIcon,
    Image,
    X,
    Check,
    Loader2,
    AlertCircle,
    ArrowLeft,
    Camera
} from 'lucide-react';
import './Upload.css';

const Upload = () => {
    const navigate = useNavigate();
    const { isAuthenticated, admin } = useAuth();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Umum'
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [dragging, setDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const categories = ['Umum', 'Alam', 'Budaya', 'Aktivitas', 'Infrastruktur', 'Lainnya'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileSelect = useCallback((file) => {
        if (!file) return;

        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            setError('Format file tidak didukung. Gunakan JPEG, PNG, GIF, atau WebP.');
            return;
        }

        // Validate file size (10MB max)
        if (file.size > 10 * 1024 * 1024) {
            setError('Ukuran file terlalu besar. Maksimal 10MB.');
            return;
        }

        setError('');
        setSelectedFile(file);

        // Create preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setDragging(false);

        const file = e.dataTransfer.files[0];
        handleFileSelect(file);
    }, [handleFileSelect]);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setDragging(false);
    }, []);

    const removeFile = () => {
        setSelectedFile(null);
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.title.trim()) {
            setError('Judul foto harus diisi');
            return;
        }

        if (!selectedFile) {
            setError('Pilih file gambar terlebih dahulu');
            return;
        }

        setLoading(true);

        try {
            const uploadData = new FormData();
            uploadData.append('title', formData.title.trim());
            uploadData.append('description', formData.description.trim());
            uploadData.append('category', formData.category);
            uploadData.append('image', selectedFile);

            await galleryAPI.upload(uploadData);

            setSuccess(true);

            // Reset form
            setFormData({ title: '', description: '', category: 'Umum' });
            removeFile();

            // Redirect after success
            setTimeout(() => {
                navigate('/galeri');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Gagal mengunggah foto. Silakan coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="upload-page">
                <div className="container">
                    <div className="upload-locked">
                        <div className="locked-icon">
                            <Camera size={48} />
                        </div>
                        <h2>Akses Terbatas</h2>
                        <p>Anda harus login sebagai admin untuk mengunggah foto.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="upload-page">
            {/* Header */}
            <section className="upload-header">
                <div className="container">
                    <button className="back-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={20} />
                        Kembali
                    </button>
                    <div className="upload-header-content">
                        <h1>Upload Foto</h1>
                        <p>Tambahkan foto baru ke galeri desa</p>
                    </div>
                    <div className="admin-welcome">
                        Selamat datang, <strong>{admin?.name || 'Admin'}</strong>
                    </div>
                </div>
            </section>

            {/* Upload Form */}
            <section className="upload-content section">
                <div className="container">
                    <div className="upload-card">
                        {success ? (
                            <div className="upload-success animate-fade-in">
                                <div className="success-icon">
                                    <Check size={40} />
                                </div>
                                <h3>Foto Berhasil Diunggah!</h3>
                                <p>Foto telah ditambahkan ke galeri. Anda akan diarahkan ke halaman galeri...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="upload-form">
                                {error && (
                                    <div className="upload-error animate-fade-in">
                                        <AlertCircle size={18} />
                                        <span>{error}</span>
                                        <button type="button" onClick={() => setError('')}>
                                            <X size={16} />
                                        </button>
                                    </div>
                                )}

                                <div className="form-grid">
                                    {/* File Upload Area */}
                                    <div className="upload-area-wrapper">
                                        <label className="form-label">File Gambar *</label>

                                        {preview ? (
                                            <div className="file-preview">
                                                <img src={preview} alt="Preview" />
                                                <button
                                                    type="button"
                                                    className="remove-file"
                                                    onClick={removeFile}
                                                >
                                                    <X size={18} />
                                                </button>
                                                <div className="file-info">
                                                    <span>{selectedFile?.name}</span>
                                                    <span>{(selectedFile?.size / 1024 / 1024).toFixed(2)} MB</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div
                                                className={`file-upload ${dragging ? 'dragging' : ''}`}
                                                onDrop={handleDrop}
                                                onDragOver={handleDragOver}
                                                onDragLeave={handleDragLeave}
                                                onClick={() => fileInputRef.current?.click()}
                                            >
                                                <Image className="file-upload-icon" />
                                                <p className="file-upload-text">
                                                    <strong>Klik untuk memilih</strong> atau drag & drop gambar di sini
                                                </p>
                                                <p className="file-upload-hint">
                                                    JPEG, PNG, GIF, WebP (Maks. 10MB)
                                                </p>
                                            </div>
                                        )}

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                                            onChange={(e) => handleFileSelect(e.target.files[0])}
                                            style={{ display: 'none' }}
                                        />
                                    </div>

                                    {/* Form Fields */}
                                    <div className="form-fields">
                                        <div className="form-group">
                                            <label htmlFor="title" className="form-label">Judul Foto *</label>
                                            <input
                                                id="title"
                                                name="title"
                                                type="text"
                                                className="form-input"
                                                placeholder="Masukkan judul foto"
                                                value={formData.title}
                                                onChange={handleInputChange}
                                                disabled={loading}
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="category" className="form-label">Kategori</label>
                                            <select
                                                id="category"
                                                name="category"
                                                className="form-input form-select"
                                                value={formData.category}
                                                onChange={handleInputChange}
                                                disabled={loading}
                                            >
                                                {categories.map(cat => (
                                                    <option key={cat} value={cat}>{cat}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="description" className="form-label">Deskripsi (Opsional)</label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                className="form-input form-textarea"
                                                placeholder="Tambahkan deskripsi foto..."
                                                rows="4"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                disabled={loading}
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg upload-submit"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <Loader2 className="spinner-icon" size={20} />
                                                    Mengunggah...
                                                </>
                                            ) : (
                                                <>
                                                    <UploadIcon size={20} />
                                                    Unggah Foto
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Upload;
