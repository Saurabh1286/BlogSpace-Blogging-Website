import express from 'express';
import { fetchPosts , createPost, fetchAuthor, fetchPostbyId, fetchComments, addComment, fetchAuthorPosts, toggleUpvote} from '../apis/postApi.js';

const router = express.Router();

router.get('/allposts', fetchPosts);
router.post('/create-post', createPost);
router.get('/fetch-author/:id', fetchAuthor);
router.get('/fetch-post/:id', fetchPostbyId);
router.get('/fetch-comment/:id', fetchComments);
router.get('/fetch-author-posts/:authorID', fetchAuthorPosts);
router.post('/add-comment', addComment);
router.post('/toggle-upvote', toggleUpvote);
export default router;
