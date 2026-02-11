# Website Profil Desa Nagabosar

Website profil desa modern dengan arsitektur full-stack JavaScript menggunakan React untuk frontend dan Node.js/Express untuk backend.

## 🚀 Fitur Utama

- **Beranda** - Menampilkan slider gambar utama desa dengan judul dan deskripsi
- **Galeri** - Menampilkan kumpulan foto desa dengan filter kategori dan lightbox
- **Upload Foto** - Halaman khusus admin untuk mengunggah foto ke galeri
- **Footer Dinamis** - Menampilkan informasi desa, kontak, dan copyright

## 🛠️ Teknologi

### Frontend
- React 19
- React Router DOM
- Axios
- Lucide React (icons)
- Vite

### Backend
- Node.js
- Express.js
- SQLite (better-sqlite3)
- JWT untuk autentikasi
- Multer untuk upload file
- bcryptjs untuk hashing password

## 📁 Struktur Proyek

```
Nagabosar/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── upload.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── gallery.js
│   │   │   ├── home.js
│   │   │   └── village.js
│   │   ├── seeders/
│   │   │   └── seed.js
│   │   └── server.js
│   ├── uploads/
│   ├── data/
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   └── LoginModal/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Gallery/
│   │   │   └── Upload/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── config/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── package.json
```

## 🏃‍♂️ Cara Menjalankan

### 1. Install Dependencies

```bash
# Di root folder
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Setup Database

```bash
cd backend
npm run seed
```

Ini akan membuat:
- User admin (`username: admin`, `password: admin123`)
- Informasi dasar desa
- Sample data konten beranda dan galeri

### 3. Jalankan Aplikasi

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend berjalan di `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend berjalan di `http://localhost:5173`

Atau jalankan keduanya sekaligus dari root folder:
```bash
npm run dev
```

## 🔐 Kredensial Admin

- **Username:** admin
- **Password:** admin123

> Login hanya diperlukan saat mengakses halaman "Upload Foto"

## 📡 API Endpoints

### Auth
- `POST /api/auth/login` - Login admin
- `GET /api/auth/verify` - Verifikasi token
- `POST /api/auth/logout` - Logout

### Home Content
- `GET /api/home` - Ambil semua konten beranda
- `GET /api/home/:id` - Ambil konten berdasarkan ID
- `POST /api/home` - Tambah konten (protected)
- `PUT /api/home/:id` - Update konten (protected)
- `DELETE /api/home/:id` - Hapus konten (protected)

### Gallery
- `GET /api/gallery` - Ambil semua foto
- `GET /api/gallery/:id` - Ambil foto berdasarkan ID
- `POST /api/gallery` - Upload foto (protected)
- `PUT /api/gallery/:id` - Update foto (protected)
- `DELETE /api/gallery/:id` - Hapus foto (protected)

### Village Info
- `GET /api/village` - Ambil informasi desa
- `PUT /api/village` - Update informasi desa (protected)

## 🎨 Desain

Website menggunakan desain modern dengan:
- Tema warna hijau (Primary: Emerald Green)
- Glassmorphism effect pada navbar
- Animasi dan transisi halus
- Responsif untuk semua ukuran layar
- Typography Inter & Outfit dari Google Fonts

## 📝 Catatan Pengembangan

- File gambar disimpan di folder `backend/uploads/`
- Database SQLite disimpan di folder `backend/data/`
- JWT token berlaku selama 24 jam
- Maksimal ukuran upload file: 10MB
- Format file yang didukung: JPEG, PNG, GIF, WebP

## 📄 Lisensi

Hak Cipta © 2026 Desa Nagabosar. Seluruh hak cipta dilindungi.
