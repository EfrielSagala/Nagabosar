const express = require('express');
const db = require('../config/firebase');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();
const COLLECTION_NAME = 'settings';
const DOC_ID = 'village_info';

// Get village info (public)
router.get('/', async (req, res) => {
    try {
        const doc = await db.collection(COLLECTION_NAME).doc(DOC_ID).get();

        if (!doc.exists) {
            return res.json({
                success: true,
                data: {
                    name: 'Desa Naga Bosar',
                    address: 'Alamat belum diatur',
                    phone: '',
                    email: '',
                    description: ''
                }
            });
        }

        res.json({
            success: true,
            data: doc.data()
        });
    } catch (error) {
        console.error('Get village info error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal mengambil informasi desa'
        });
    }
});

// Update village info (protected)
router.put('/', authMiddleware, async (req, res) => {
    try {
        const { name, address, phone, email, description, social_facebook, social_instagram, social_twitter } = req.body;

        const docRef = db.collection(COLLECTION_NAME).doc(DOC_ID);
        const doc = await docRef.get();

        const data = {
            name,
            address,
            phone,
            email,
            description,
            social_facebook,
            social_instagram,
            social_twitter,
            updated_at: new Date().toISOString()
        };

        // If exists, merge (update), if not set (create)
        // Actually, we want to keep existing fields if not provided?
        // The original code did partial updates.
        // Let's do deep merge or just update with provided fields?
        // Original code: name || existingInfo.name

        // Better way with Firestore set({ ... }, { merge: true })
        // But we need to construct the object with ONLY defined fields to avoid overwriting with undefined.

        const updates = {};
        if (name !== undefined) updates.name = name;
        if (address !== undefined) updates.address = address;
        if (phone !== undefined) updates.phone = phone;
        if (email !== undefined) updates.email = email;
        if (description !== undefined) updates.description = description;
        if (social_facebook !== undefined) updates.social_facebook = social_facebook;
        if (social_instagram !== undefined) updates.social_instagram = social_instagram;
        if (social_twitter !== undefined) updates.social_twitter = social_twitter;
        updates.updated_at = new Date().toISOString();

        await docRef.set(updates, { merge: true });

        const updatedDoc = await docRef.get();

        res.json({
            success: true,
            message: 'Informasi desa berhasil diperbarui',
            data: updatedDoc.data()
        });
    } catch (error) {
        console.error('Update village info error:', error);
        res.status(500).json({
            success: false,
            message: 'Gagal memperbarui informasi desa'
        });
    }
});

module.exports = router;
