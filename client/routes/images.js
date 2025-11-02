import express from 'express';
import multer from 'multer';
import { storeImage } from '../apis/imageApi.js';

const router = express.Router();

// Configure multer to store files in memory
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size
  },
  fileFilter: (req, file, cb) => {
    // Accept only PNG and JPG files
    if (file.mimetype === 'image/png' || 
        file.mimetype === 'image/jpeg' || 
        file.mimetype === 'image/jpg') {
      cb(null, true);
    } else {
      cb(new Error('Only PNG and JPG images are allowed'), false);
    }
  },
});

// Routes
router.post('/store-image', upload.single('image'), storeImage);

export default router;