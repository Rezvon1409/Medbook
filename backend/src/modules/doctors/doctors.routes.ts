import { Router } from 'express';
import { DoctorsController } from './doctors.controller';

const router = Router();

router.get('/', DoctorsController.listDoctors);
router.get('/:id', DoctorsController.getDoctorById);
router.get('/:id/slots', DoctorsController.getAvailableSlots);

export default router;
export { router as doctorsRouter };
