import { Router } from 'express';
import { HospitalsController } from './hospitals.controller';

const router = Router();

router.get('/', HospitalsController.listHospitals);
router.get('/:id', HospitalsController.getHospitalById);
router.get('/:id/doctors', HospitalsController.getHospitalDoctors);

export default router;
export { router as hospitalsRouter };
