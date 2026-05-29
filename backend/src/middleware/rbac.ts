import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/apiResponse';
import { Role } from 'shared';

export const authorize = (allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as any).user;
    if (!user) {
      sendError(res, 'User context missing in authorization check', 500);
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      sendError(res, 'Access denied. Insufficient permissions.', 403);
      return;
    }

    next();
  };
};
