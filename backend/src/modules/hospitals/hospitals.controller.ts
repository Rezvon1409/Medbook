import { Request, Response, NextFunction } from 'express';
import { HospitalsService } from './hospitals.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export class HospitalsController {
  static async listHospitals(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { search, city } = req.query;
      const hospitals = await HospitalsService.listHospitals({
        search: search as string,
        city: city as string,
      });
      sendSuccess(res, 'Hospitals retrieved successfully', hospitals);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to list hospitals', 400);
    }
  }

  static async getHospitalById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const hospital = await HospitalsService.getHospitalById(req.params.id);
      sendSuccess(res, 'Hospital retrieved successfully', hospital);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to get hospital details', 400);
    }
  }

  static async getHospitalDoctors(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const doctors = await HospitalsService.getHospitalDoctors(req.params.id);
      sendSuccess(res, 'Hospital doctors retrieved successfully', doctors);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to get hospital doctors', 400);
    }
  }
}
