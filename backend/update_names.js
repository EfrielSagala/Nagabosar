const db = require('./src/config/database');

console.log('🔄 Updating database names...');

try {
    // Update Village Info
    const villageInfo = db.prepare('SELECT * FROM village_info').all();
    console.log(`Found ${villageInfo.length} village info records.`);

    db.prepare(`UPDATE village_info SET name = REPLACE(name, 'Nagabosar', 'Naga Bosar')`).run();
    db.prepare(`UPDATE village_info SET description = REPLACE(description, 'Nagabosar', 'Naga Bosar')`).run();
    db.prepare(`UPDATE village_info SET address = REPLACE(address, 'Nagabosar', 'Naga Bosar')`).run();

    // Update Home Content
    const homeContent = db.prepare('SELECT * FROM home_content').all();
    console.log(`Found ${homeContent.length} home content records.`);

    db.prepare(`UPDATE home_content SET title = REPLACE(title, 'Nagabosar', 'Naga Bosar')`).run();
    db.prepare(`UPDATE home_content SET description = REPLACE(description, 'Nagabosar', 'Naga Bosar')`).run();

    // Update Gallery Content
    const gallery = db.prepare('SELECT * FROM gallery').all();
    console.log(`Found ${gallery.length} gallery records.`);

    db.prepare(`UPDATE gallery SET title = REPLACE(title, 'Nagabosar', 'Naga Bosar')`).run();
    db.prepare(`UPDATE gallery SET description = REPLACE(description, 'Nagabosar', 'Naga Bosar')`).run();

    console.log('✅ Database updated successfully.');
} catch (error) {
    console.error('❌ Error updating database:', error);
}
