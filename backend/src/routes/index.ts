import { Router } from 'express';
import { authRouter } from '../modules/auth/auth.routes';
import { usersRouter } from '../modules/users/users.routes';
import { doctorsRouter } from '../modules/doctors/doctors.routes';
import { hospitalsRouter } from '../modules/hospitals/hospitals.routes';
import { appointmentsRouter } from '../modules/appointments/appointments.routes';

const router = Router();

router.use('/auth', authRouter);
router.use('/users', usersRouter);
router.use('/doctors', doctorsRouter);
router.use('/hospitals', hospitalsRouter);
router.use('/appointments', appointmentsRouter);

export default router;
export { router as apiRouter };
