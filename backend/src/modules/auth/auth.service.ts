import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../../config/db';
import { LoginInput, RegisterInput, Role } from 'shared';

const JWT_SECRET = process.env.JWT_SECRET || 'medbook_super_secret_jwt_key_2026_dushanbe';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'medbook_super_secret_refresh_key_2026_dushanbe';

export class AuthService {
  static async register(input: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Role-based authorization code / passcode verification
    if (input.role === 'DOCTOR' || input.role === 'HOSPITAL_ADMIN' || input.role === 'SUPER_ADMIN') {
      const secretKey = (input as any).secretKey;
      const expectedKey = input.role === 'SUPER_ADMIN'
        ? (process.env.ADMIN_REGISTRATION_KEY || 'MEDBOOK_SUPER_ADMIN_2026')
        : (process.env.DOCTOR_REGISTRATION_KEY || 'MEDBOOK_DOCTOR_2026');

      if (secretKey !== expectedKey) {
        throw new Error(`Неверный секретный код доступа для роли: ${input.role}`);
      }
    }

    const passwordHash = await bcrypt.hash(input.password, 12);

    const user = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email: input.email,
          name: input.name,
          passwordHash,
          phone: input.phone || null,
          role: input.role as Role,
        },
      });

      // If registered as DOCTOR, automatically create doctor profile skeleton
      if (input.role === 'DOCTOR') {
        await tx.doctor.create({
          data: {
            userId: newUser.id,
            specialisation: 'General Practitioner', // Default specialisation
            experienceYears: 0,
            consultationFee: 50.0, // Default fee
          },
        });
      }

      return newUser;
    });

    return this.generateAuthResponse(user);
  }

  static async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (!user || !user.passwordHash) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    return this.generateAuthResponse(user);
  }

  static async refresh(refreshToken: string) {
    const tokenRecord = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
      if (tokenRecord) {
        await prisma.refreshToken.delete({ where: { id: tokenRecord.id } });
      }
      throw new Error('Invalid or expired refresh token');
    }

    // Revoke old token and generate a new one
    await prisma.refreshToken.delete({ where: { id: tokenRecord.id } });
    return this.generateAuthResponse(tokenRecord.user);
  }

  static async logout(refreshToken: string) {
    try {
      await prisma.refreshToken.delete({
        where: { token: refreshToken },
      });
    } catch (e) {
      // Ignore if token doesn't exist
    }
  }

  private static async generateAuthResponse(user: any) {
    const accessToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { id: user.id },
      JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.refreshToken.create({
      data: {
        userId: user.id,
        token: refreshToken,
        expiresAt,
      },
    });

    // Remove password hash from user object
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      accessToken,
      refreshToken,
      user: userWithoutPassword,
    };
  }
}
