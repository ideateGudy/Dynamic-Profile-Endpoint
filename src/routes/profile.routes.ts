import express, { type Request, type Response, type Router } from 'express';
import { getProfileController } from '../controllers/profile.controllers.ts';

const router: Router = express.Router();

router.get('/me', getProfileController);

export default router;