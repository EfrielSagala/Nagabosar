const express = require('express');
const db = require('../config/firebase');
const { authMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');
const cloudinary = require('../config/cloudinary');

const router = express.Router();
const COLLECTION_NAME = 'home_content';

// Get all home content (public)
router.get('/', async (req, res) => {
    try {
        const snapshot = await db.collection(COLLECTION_NAME)
            .where('is_active', '==', 1) // Store as number 1 or boolean true? Let's keep 1 for compatibility or change to true. 
            // SQLite used 1/0. Firestore can use boolean. 
            // Let's assume we'll save as strict boolean: true/false. 
            // If migration from SQLite -> seed needed, we'll converting. 
            // For now, let's query for both or just standard.
            // Querying might be tricky if data types mix. Let's stick to number 1/0 if we want closest behavior to old code 
            // OR switch to boolean `true`. I will switch to boolean `true` in create/update.
            // But wait, user might have existing logic expecting 1/0? 
            // Frontend just consumes JSON.
            // I'll use true/false.
            .orderBy('display_order', 'asc')
            .get();

        // If 'is_active' filtering fails due to index missing, we might need to filter in memory for now.
        // Or create index.
        // For starter, let's filter in memory if "is_active" check makes it empty (due to type mismatch).
        // Safest: get all, filter in memory.

        const allDocs = await db.collection(COLLECTION_NAME).orderBy('display_order', 'asc').get();
        const contents = allDocs.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(item => item.is_active === 1 || item.is_active === true || item.is_active === '1');

        res.json({
            success: true,
            data: contents
        });
    } catch (error) {
        console.error('Get home content error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data konten beranda'
        });
    }
});

// Get single home content
router.get('/:id', async (req, res) => {
    try {
        const doc = await db.collection(COLLECTION_NAME).doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Konten tidak ditemukan'
            });
        }

        res.json({
            success: true,
            data: { id: doc.id, ...doc.data() }
        });
    } catch (error) {
        console.error('Get home content error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data konten'
        });
    }
});

// Create home content (protected)
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { title, description, display_order } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Judul harus diisi'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Gambar harus diunggah'
            });
        }

        const imagePath = req.file.path; // Cloudinary URL

        const newContent = {
            title,
            description: description || '',
            image_path: imagePath,
            display_order: parseInt(display_order) || 0,
            is_active: true, // Boolean
            created_at: new Date().toISOString()
        };

        const docRef = await db.collection(COLLECTION_NAME).add(newContent);
        const savedDoc = await docRef.get();

        res.status(201).json({
            success: true,
            message: 'Konten beranda berhasil ditambahkan',
            data: { id: savedDoc.id, ...savedDoc.data() }
        });
    } catch (error) {
        console.error('Create home content error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal menambahkan konten beranda'
        });
    }
});

// Helper to extract public ID from Cloudinary URL
const getPublicIdFromUrl = (url) => {
    try {
        if (!url) return null;
        const parts = url.split('/');
        const filename = parts.pop().split('.')[0];
        const folder = parts.pop();
        const parentFolder = parts.pop();
        return `${parentFolder}/${folder}/${filename}`;
    } catch (error) {
        console.error('Error extracting public ID:', error);
        return null;
    }
};

// Update home content (protected)
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, display_order, is_active } = req.body;

        const docRef = db.collection(COLLECTION_NAME).doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Konten tidak ditemukan'
            });
        }

        const existingContent = doc.data();
        let imagePath = existingContent.image_path;

        if (req.file) {
            imagePath = req.file.path; // Cloudinary URL

            // Delete old image from Cloudinary
            if (existingContent.image_path) {
                const publicId = getPublicIdFromUrl(existingContent.image_path);
                if (publicId) {
                    cloudinary.uploader.destroy(publicId);
                }
            }
        }

        const updates = {
            title: title || existingContent.title,
            description: description !== undefined ? description : existingContent.description,
            image_path: imagePath,
            display_order: display_order !== undefined ? parseInt(display_order) : existingContent.display_order,
            is_active: is_active !== undefined ? (is_active === 'true' || is_active === true) : existingContent.is_active,
            updated_at: new Date().toISOString()
        };

        await docRef.update(updates);
        const updatedDoc = await docRef.get();

        res.json({
            success: true,
            message: 'Konten beranda berhasil diperbarui',
            data: { id: updatedDoc.id, ...updatedDoc.data() }
        });
    } catch (error) {
        console.error('Update home content error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui konten beranda'
        });
    }
});

// Delete home content (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection(COLLECTION_NAME).doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Konten tidak ditemukan'
            });
        }

        const existingContent = doc.data();

        // Delete image from Cloudinary
        if (existingContent.image_path) {
            const publicId = getPublicIdFromUrl(existingContent.image_path);
            if (publicId) {
                cloudinary.uploader.destroy(publicId);
            }
        }

        await docRef.delete();

        res.json({
            success: true,
            message: 'Konten beranda berhasil dihapus'
        });
    } catch (error) {
        console.error('Delete home content error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus konten beranda'
        });
    }
});

module.exports = router;
