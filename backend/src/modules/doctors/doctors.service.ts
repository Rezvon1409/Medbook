import prisma from '../../config/db';

export class DoctorsService {
  static async listDoctors(filters: {
    search?: string;
    specialisation?: string;
    city?: string;
    rating?: string;
    hospitalId?: string;
  }) {
    const whereClause: any = {
      isVerified: true, // Only show verified doctors in the public list
    };

    if (filters.specialisation) {
      whereClause.specialisation = {
        contains: filters.specialisation,
      };
    }

    if (filters.hospitalId) {
      whereClause.hospitalId = filters.hospitalId;
    }

    if (filters.city) {
      whereClause.hospital = {
        city: {
          contains: filters.city,
        },
      };
    }

    if (filters.rating) {
      whereClause.rating = {
        gte: parseFloat(filters.rating),
      };
    }

    if (filters.search) {
      whereClause.user = {
        name: {
          contains: filters.search,
        },
      };
    }

    const doctors = await prisma.doctor.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatarUrl: true,
          },
        },
        hospital: {
          select: {
            id: true,
            name: true,
            city: true,
            address: true,
          },
        },
      },
      orderBy: {
        rating: 'desc',
      },
    });

    return doctors;
  }

  static async getDoctorById(id: string) {
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatarUrl: true,
          },
        },
        hospital: true,
        slots: {
          where: {
            startTime: {
              gte: new Date(),
            },
            isBooked: false,
          },
          orderBy: {
            startTime: 'asc',
          },
          take: 20, // Max 20 slots at once
        },
      },
    });

    if (!doctor) {
      throw new Error('Doctor not found');
    }

    return doctor;
  }

  static async getAvailableSlots(doctorId: string) {
    const slots = await prisma.doctorSlot.findMany({
      where: {
        doctorId,
        isBooked: false,
        startTime: {
          gte: new Date(),
        },
      },
      orderBy: {
        startTime: 'asc',
      },
    });

    return slots;
  }
}
