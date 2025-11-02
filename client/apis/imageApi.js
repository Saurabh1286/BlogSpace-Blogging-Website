import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Then construct absolute path
const uploadDir = path.join(__dirname, '../server/images/uploads');

const imageHasher = (imageBuffer) => {
  try {
    const hashFunc = crypto.createHash('sha256');
    hashFunc.update(imageBuffer);
    const imgHash = hashFunc.digest('hex');
    return { error: false, imgHash };
  } catch (err) {
    return { error: true, err_msg: err.message };
  }
};

export const storeImage = async (req, res) => {
  try {
    // Check if file was uploaded via multer
    console.log("Starting image storing!");
    if (!req.file) {
      return res.status(400).json({ message: 'No image file uploaded' });
    }

    const imageBuffer = req.file.buffer;
    const originalName = req.file.originalname;
    const mimeType = req.file.mimetype;

    // Validate mime type
    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(mimeType)) {
      return res.status(400).json({ message: 'Only PNG and JPG images are allowed' });
    }

    console.log('Received image:', originalName, mimeType);

    // Hash the image
    const { error, imgHash, err_msg } = imageHasher(imageBuffer);
    if (error) {
      return res.status(500).json({ message: 'Error hashing image', err_msg });
    }
    
    // Store image using hash as filename
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    } 

    const fileExt = path.extname(originalName) || '.png';
    const fileName = `${imgHash}${fileExt}`;
    const filePath = path.join(uploadDir, fileName);
    
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, imageBuffer);
    } else {
      console.log('⚠️ Image already exists, skipping write.');
    }

    console.log('✅ Image stored at:', filePath);

    return res.status(200).json({
      message: 'Image stored successfully',
      imgHash,
      filePath: fileName,
    });
  } catch (err) {
    console.error('Error storing image:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};