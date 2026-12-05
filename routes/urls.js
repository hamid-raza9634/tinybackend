import express from 'express';
import { saveURL } from '../controllers/SaveURL.js';
import { redirectURL } from '../controllers/RedirectURL.js';

const router = express.Router();

router.post('/save', saveURL);
router.get('/:shortId', redirectURL);

export default router;

