import express from 'express';
import { getGuards, createGuard } from '../controllers/guardController.js';

const router = express.Router();

router.route('/')
  .get(getGuards)
  .post(createGuard);

export default router;
