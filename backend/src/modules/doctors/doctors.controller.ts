import { Request, Response, NextFunction } from 'express';
import { DoctorsService } from './doctors.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export class DoctorsController {
  static async listDoctors(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { search, specialisation, city, rating, hospitalId } = req.query;
      const doctors = await DoctorsService.listDoctors({
        search: search as string,
        specialisation: specialisation as string,
        city: city as string,
        rating: rating as string,
        hospitalId: hospitalId as string,
      });
      sendSuccess(res, 'Doctors retrieved successfully', doctors);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to list doctors', 400);
    }
  }

  static async getDoctorById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doctor = await DoctorsService.getDoctorById(req.params.id);
      sendSuccess(res, 'Doctor profile retrieved successfully', doctor);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to get doctor details', 400);
    }
  }

  static async getAvailableSlots(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const slots = await DoctorsService.getAvailableSlots(req.params.id);
      sendSuccess(res, 'Available slots retrieved successfully', slots);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to retrieve available slots', 400);
    }
  }
}
