import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { sendSuccess, sendError } from '../../utils/apiResponse';

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await AuthService.register(req.body);
      
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      sendSuccess(res, 'Registration successful', {
        accessToken: result.accessToken,
        user: result.user,
      }, 211); // Custom status for created, or 201
    } catch (error: any) {
      sendError(res, error.message || 'Registration failed', 400);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await AuthService.login(req.body);

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      sendSuccess(res, 'Login successful', {
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error: any) {
      sendError(res, error.message || 'Login failed', 400);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Retrieve refresh token from cookies, request body, or auth headers
      let refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

      // Manual fallback parser if cookie-parser middleware is not configured
      if (!refreshToken && req.headers.cookie) {
        const cookies = req.headers.cookie.split(';').reduce((acc: any, cookie) => {
          const [key, val] = cookie.trim().split('=');
          acc[key] = val;
          return acc;
        }, {});
        refreshToken = cookies.refreshToken;
      }

      if (!refreshToken) {
        sendError(res, 'Refresh token missing', 400);
        return;
      }

      const result = await AuthService.refresh(refreshToken);

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      sendSuccess(res, 'Token refreshed successfully', {
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error: any) {
      sendError(res, error.message || 'Token refresh failed', 400);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

      if (!refreshToken && req.headers.cookie) {
        const cookies = req.headers.cookie.split(';').reduce((acc: any, cookie) => {
          const [key, val] = cookie.trim().split('=');
          acc[key] = val;
          return acc;
        }, {});
        refreshToken = cookies.refreshToken;
      }

      if (refreshToken) {
        await AuthService.logout(refreshToken);
      }

      res.clearCookie('refreshToken');
      sendSuccess(res, 'Logout successful', null);
    } catch (error: any) {
      sendError(res, error.message || 'Logout failed', 400);
    }
  }
}
