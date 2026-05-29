import prisma from '../../config/db';

export class HospitalsService {
  static async listHospitals(filters: { search?: string; city?: string }) {
    const whereClause: any = {};

    if (filters.city) {
      whereClause.city = {
        contains: filters.city,
      };
    }

    if (filters.search) {
      whereClause.OR = [
        {
          name: {
            contains: filters.search,
          },
        },
        {
          address: {
            contains: filters.search,
          },
        },
      ];
    }

    const hospitals = await prisma.hospital.findMany({
      where: whereClause,
      orderBy: {
        rating: 'desc',
      },
    });

    return hospitals.map((hosp) => ({
      ...hosp,
      departments: hosp.departments ? hosp.departments.split(', ') : [],
      services: hosp.services ? hosp.services.split(', ') : [],
    }));
  }

  static async getHospitalById(id: string) {
    const hospital = await prisma.hospital.findUnique({
      where: { id },
      include: {
        doctors: {
          where: {
            isVerified: true,
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatarUrl: true,
              },
            },
          },
        },
      },
    });

    if (!hospital) {
      throw new Error('Hospital not found');
    }

    return {
      ...hospital,
      departments: hospital.departments ? hospital.departments.split(', ') : [],
      services: hospital.services ? hospital.services.split(', ') : [],
    };
  }

  static async getHospitalDoctors(hospitalId: string) {
    const doctors = await prisma.doctor.findMany({
      where: {
        hospitalId,
        isVerified: true,
      },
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
      },
    });

    return doctors;
  }
}
