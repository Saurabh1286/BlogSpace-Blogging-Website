import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import fetchPostsRoute from '../routes/postRoute.js'
import imageRoute from '../routes/images.js'
import accountRoute from '../routes/account.js'
import path from 'path';
import { fileURLToPath } from 'url';

// __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

const app = express();
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;
console.log("dir name: ", __dirname);
// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));

const imagesPath = path.join(__dirname, '/images/uploads');

// Print the resolved absolute path
console.log("Serving images from:", imagesPath);

// Routes
app.use('/api/blogs/', fetchPostsRoute);
app.use(
  '/api/images/fetch-image',
  express.static(path.join(imagesPath))
);
app.use('/api/images/store-image', express.raw({ type: 'image/png', limit: '10mb'}));
app.use('/api/images/', imageRoute);
app.use('/api/account/', accountRoute);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
