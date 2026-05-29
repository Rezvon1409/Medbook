import { Router } from 'express';
import { AppointmentsController } from './appointments.controller';
import { authenticate } from '../../middleware/auth';
import { validateRequest } from '../../middleware/validate';
import { bookAppointmentSchema } from 'shared';

const router = Router();

router.use(authenticate); // Secure all appointments routes

router.get('/', AppointmentsController.listAppointments);
router.post('/', validateRequest(bookAppointmentSchema), AppointmentsController.bookAppointment);
router.delete('/:id', AppointmentsController.cancelAppointment);

export default router;
export { router as appointmentsRouter };
