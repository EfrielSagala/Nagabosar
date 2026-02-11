const express = require('express');
const db = require('../config/firebase'); // Use Firebase
const { authMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');
const path = require('path');

const router = express.Router();

const COLLECTION_NAME = 'gallery';

// Get all gallery photos (public)
router.get('/', async (req, res) => {
    try {
        const { category, limit, offset } = req.query;

        let query = db.collection(COLLECTION_NAME);

        if (category && category !== 'Semua') {
            query = query.where('category', '==', category);
        }

        query = query.orderBy('created_at', 'desc');

        if (limit) {
            query = query.limit(parseInt(limit));
        }

        if (offset) {
            query = query.offset(parseInt(offset));
        }

        const snapshot = await query.get();
        const photos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // Get total count (separate filtered query for count)
        // Note: Firestore count aggregation is available but for simplicity we might just count all or filter
        // For strict free tier/performance on large sets this might be expensive, 
        // but for this app size it's fine. 
        // To be accurate with filters, we need a separate count query.

        let countQuery = db.collection(COLLECTION_NAME);
        if (category && category !== 'Semua') {
            countQuery = countQuery.where('category', '==', category);
        }
        const countSnapshot = await countQuery.count().get();
        const total = countSnapshot.data().count;

        // Get categories (distinct is checking all docs)
        // Firestore doesn't have native "DISTINCT" query. 
        // We'll filter unique categories from the fetched photos or ALL meta. 
        // For efficiency in large apps we'd store categories in a separate collection.
        // Here, let's just fetch all unique categories from the photos we have or a separate aggregation.
        // For now, hardcoding or fetching all might be needed. 
        // Let's optimize: fetch all headers only? No. 
        // For small app: Just fetching unique from filtered result or client side?
        // Let's implement a simple Distinct by fetching just categories if needed, 
        // OR better: Just return what we have and let frontend handle complete list if needed? 
        // The original code returned ALL categories. 
        // Let's fetch all docs (projection) to get categories? Too expensive.
        // Let's assume standard categories + what's in filtered view?
        // Current implementation: return 'Semua' + detected.

        // Simpler approach for now:
        const allDocsForCats = await db.collection(COLLECTION_NAME).select('category').get();
        const categoriesSet = new Set(allDocsForCats.docs.map(doc => doc.data().category));
        const categories = Array.from(categoriesSet).sort();

        res.json({
            success: true,
            data: {
                photos,
                total: total,
                categories: ['Semua', ...categories]
            }
        });
    } catch (error) {
        console.error('Get gallery error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data galeri'
        });
    }
});

// Get single photo
router.get('/:id', async (req, res) => {
    try {
        const doc = await db.collection(COLLECTION_NAME).doc(req.params.id).get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Foto tidak ditemukan'
            });
        }

        res.json({
            success: true,
            data: { id: doc.id, ...doc.data() }
        });
    } catch (error) {
        console.error('Get photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil data foto'
        });
    }
});

// Upload photo (protected)
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { title, description, category } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Judul foto harus diisi'
            });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'File gambar harus diunggah'
            });
        }

        const imagePath = req.file.path; // Cloudinary URL

        const newPhotoData = {
            title,
            description: description || '',
            category: category || 'Umum',
            image_path: imagePath,
            uploaded_by: req.admin.id,
            created_at: new Date().toISOString()
        };

        const docRef = await db.collection(COLLECTION_NAME).add(newPhotoData);
        const savedDoc = await docRef.get();

        res.status(201).json({
            success: true,
            message: 'Foto berhasil diunggah',
            data: { id: savedDoc.id, ...savedDoc.data() }
        });
    } catch (error) {
        console.error('Upload photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengunggah foto'
        });
    }
});

// Update photo (protected)
router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, category } = req.body;

        const docRef = db.collection(COLLECTION_NAME).doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Foto tidak ditemukan'
            });
        }

        const existingPhoto = doc.data();
        let imagePath = existingPhoto.image_path;

        if (req.file) {
            imagePath = req.file.path; // Cloudinary URL
            // Cloudinary delete logic would go here
        }

        const updates = {
            title: title || existingPhoto.title,
            description: description !== undefined ? description : existingPhoto.description,
            category: category || existingPhoto.category,
            image_path: imagePath
        };

        await docRef.update(updates);
        const updatedDoc = await docRef.get();

        res.json({
            success: true,
            message: 'Foto berhasil diperbarui',
            data: { id: updatedDoc.id, ...updatedDoc.data() }
        });
    } catch (error) {
        console.error('Update photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui foto'
        });
    }
});

// Delete photo (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection(COLLECTION_NAME).doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({
                success: false,
                message: 'Foto tidak ditemukan'
            });
        }

        await docRef.delete();

        res.json({
            success: true,
            message: 'Foto berhasil dihapus'
        });
    } catch (error) {
        console.error('Delete photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal menghapus foto'
        });
    }
});

module.exports = router;
