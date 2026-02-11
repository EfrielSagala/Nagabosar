const db = require('../config/firebase');

async function seed() {
    console.log('🌱 Starting Firestore seeding...');

    try {
        // Village Info
        const villageRef = db.collection('settings').doc('village_info');
        const villageDoc = await villageRef.get();

        if (!villageDoc.exists) {
            await villageRef.set({
                name: 'Desa Naga Bosar',
                address: 'Jl. Raya Naga Bosar No. 1, Kecamatan Naga Bosar, Kabupaten Tapanuli Utara, Provinsi Sumatera Utara 22452',
                phone: '(0633) 123456',
                email: 'admin@nagabosar.desa.id',
                description: 'Desa Naga Bosar adalah sebuah desa yang terletak di Kabupaten Tapanuli Utara, Provinsi Sumatera Utara. Desa ini memiliki keindahan alam yang mempesona dan kaya akan budaya Batak yang masih terjaga hingga saat ini.',
                updated_at: new Date().toISOString()
            });
            console.log('✅ Village info created');
        } else {
            console.log('ℹ️ Village info already exists');
        }

        // Home Content
        const homeContentSnapshot = await db.collection('home_content').limit(1).get();

        if (homeContentSnapshot.empty) {
            const homeContents = [
                {
                    title: 'Selamat Datang di Desa Naga Bosar',
                    description: 'Desa yang asri dengan pemandangan alam yang memukau dan masyarakat yang ramah',
                    image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/home/welcome.jpg', // Placeholder or use correct path logic
                    display_order: 1,
                    is_active: true
                },
                {
                    title: 'Kearifan Lokal Budaya Batak',
                    description: 'Menjaga warisan budaya leluhur dengan penuh kebanggaan',
                    image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/home/culture.jpg',
                    display_order: 2,
                    is_active: true
                },
                {
                    title: 'Potensi Wisata Alam',
                    description: 'Nikmati keindahan alam pegunungan dan danau yang mempesona',
                    image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/home/nature.jpg',
                    display_order: 3,
                    is_active: true
                }
            ];

            const batch = db.batch();
            homeContents.forEach(content => {
                const docRef = db.collection('home_content').doc();
                batch.set(docRef, { ...content, created_at: new Date().toISOString() });
            });
            await batch.commit();
            console.log('✅ Sample home content created');
        } else {
            console.log('ℹ️ Home content already exists');
        }

        // Gallery
        const gallerySnapshot = await db.collection('gallery').limit(1).get();

        if (gallerySnapshot.empty) {
            const galleryItems = [
                { title: 'Pemandangan Desa', description: 'Keindahan alam desa dari ketinggian', category: 'Alam', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/landscape1.jpg' },
                { title: 'Rumah Adat Batak', description: 'Arsitektur tradisional yang megah', category: 'Budaya', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/traditional1.jpg' },
                { title: 'Upacara Adat', description: 'Perayaan tradisi leluhur', category: 'Budaya', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/ceremony1.jpg' },
                { title: 'Pertanian Desa', description: 'Aktivitas pertanian warga', category: 'Aktivitas', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/farming1.jpg' },
                { title: 'Pemuda Desa', description: 'Kegiatan pemuda dalam membangun desa', category: 'Aktivitas', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/youth1.jpg' },
                { title: 'Sunset di Desa', description: 'Momen senja yang indah', category: 'Alam', image_path: 'https://res.cloudinary.com/datakos/image/upload/v1707200000/nagabosar/gallery/sunset1.jpg' }
            ];

            const batch = db.batch();
            galleryItems.forEach(item => {
                const docRef = db.collection('gallery').doc();
                batch.set(docRef, { ...item, uploaded_by: 1, created_at: new Date().toISOString() });
            });
            await batch.commit();
            console.log('✅ Sample gallery items created');
        } else {
            console.log('ℹ️ Gallery items already exist');
        }

        console.log('🎉 Firestore seeding completed!');

    } catch (error) {
        console.error('❌ Seeding error:', error);
    }
}

seed();
