import { Router } from 'express';
import { getDatabaseData } from '../controllers/database.controller.js';

const router = Router();

router.get('/', getDatabaseData);

export default router;
