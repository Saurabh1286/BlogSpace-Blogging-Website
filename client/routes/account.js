import express from 'express';
import { createAccount, loginAccount, updateAuthor, updateAvatar } from '../apis/accountApi.js';

const router = express.Router();

router.post('/create-account', createAccount);
router.post('/login-account', loginAccount);
router.put('/update/:id', updateAuthor);
router.post('/update-avatar', updateAvatar);
export default router;

