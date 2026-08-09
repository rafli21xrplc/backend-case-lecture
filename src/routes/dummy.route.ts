import { Router } from 'express';
import { getDummyData } from '../controllers/dummy.controller.js';

const router = Router();

router.get('/', getDummyData);

export default router;
