import { Request, Response, NextFunction } from 'express';
import { AppointmentsService } from './appointments.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export class AppointmentsController {
  static async bookAppointment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const appointment = await AppointmentsService.bookAppointment(user.id, req.body);
      sendSuccess(res, 'Appointment booked successfully', appointment, 201);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to book appointment', 400);
    }
  }

  static async listAppointments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const appointments = await AppointmentsService.listAppointments(user.id, user.role);
      sendSuccess(res, 'Appointments retrieved successfully', appointments);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to retrieve appointments', 400);
    }
  }

  static async cancelAppointment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const cancelled = await AppointmentsService.cancelAppointment(
        user.id,
        user.role,
        req.params.id
      );
      sendSuccess(res, 'Appointment cancelled successfully', cancelled);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to cancel appointment', 400);
    }
  }
}
