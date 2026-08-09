import { Router } from 'express';
import { getAllAnnouncements, createAnnouncement } from '../controllers/announcement.controller.js';
import { validateAnnouncement } from '../middlewares/validateAnnouncement.js';

const router = Router();

router.get('/', getAllAnnouncements);
router.post('/', validateAnnouncement, createAnnouncement);

export default router;