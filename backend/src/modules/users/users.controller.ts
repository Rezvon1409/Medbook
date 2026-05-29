import { Request, Response, NextFunction } from 'express';
import { UsersService } from './users.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export class UsersController {
  static async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const profile = await UsersService.getProfile(user.id);
      sendSuccess(res, 'Profile retrieved successfully', profile);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to retrieve profile', 400);
    }
  }

  static async updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user) {
        sendError(res, 'Unauthorized', 401);
        return;
      }
      const updatedProfile = await UsersService.updateProfile(user.id, req.body);
      sendSuccess(res, 'Profile updated successfully', updatedProfile);
    } catch (error: any) {
      sendError(res, error.message || 'Failed to update profile', 400);
    }
  }
}
