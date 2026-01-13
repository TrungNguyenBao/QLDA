import { Router } from 'express';
import { createProject, getProjects, getProjectOne } from '../controllers/project.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticateToken); // Protect all routes

router.get('/', getProjects);
router.post('/', createProject);
router.get('/:id', getProjectOne);

export default router;
