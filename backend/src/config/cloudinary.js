const cloudinary = require('cloudinary').v2;
require('dotenv').config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'isi_dengan_cloud_name_anda',
    api_key: process.env.CLOUDINARY_API_KEY || 'isi_dengan_api_key_anda',
    api_secret: process.env.CLOUDINARY_API_SECRET || 'isi_dengan_api_secret_anda'
});

module.exports = cloudinary;
