import { Router } from 'express';
import { UsersController } from './users.controller';
import { authenticate } from '../../middleware/auth';
import { validateRequest } from '../../middleware/validate';
import { updateProfileSchema } from 'shared';

const router = Router();

router.get('/me', authenticate, UsersController.getMe);
router.patch('/me', authenticate, validateRequest(updateProfileSchema), UsersController.updateMe);

export default router;
export { router as usersRouter };
