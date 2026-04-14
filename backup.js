const fs = require('fs');
const path = require('path');

const backupDir = path.join(__dirname, 'backups');
if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
    console.log("📁 Created new directory: /backups");
}

const currentDate = new Date().toISOString().replace(/[:.]/g, '-');
const backupFilename = `db-backup-${currentDate}.json`;
const destinationPath = path.join(backupDir, backupFilename);

try {
    fs.copyFileSync('db.json', destinationPath);
    console.log(`✅ SUCCESS: System Maintenance Complete!`);
    console.log(`💾 Data safely backed up to: backups/${backupFilename}`);
} catch (error) {
    console.log(`❌ ERROR: Failed to backup the database.`, error);
}