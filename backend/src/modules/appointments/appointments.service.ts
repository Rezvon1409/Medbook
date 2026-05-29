import prisma from '../../config/db';
import { BookAppointmentInput, Role } from 'shared';

export class AppointmentsService {
  static async bookAppointment(patientId: string, input: BookAppointmentInput) {
    const slotTime = new Date(input.slotDatetime);

    // Verify slot exists and is not already booked
    const slot = await prisma.doctorSlot.findFirst({
      where: {
        doctorId: input.doctorId,
        startTime: slotTime,
      },
    });

    if (!slot) {
      throw new Error('This time slot is not available or does not exist for this doctor');
    }

    if (slot.isBooked) {
      throw new Error('This time slot has already been booked by another patient');
    }

    // Retrieve doctor profile to capture the hospital affiliation
    const doctor = await prisma.doctor.findUnique({
      where: { id: input.doctorId },
    });

    if (!doctor) {
      throw new Error('Doctor not found');
    }

    // Book the appointment and lock the slot inside a single db transaction
    const appointment = await prisma.$transaction(async (tx) => {
      // 1. Mark slot as booked
      await tx.doctorSlot.update({
        where: { id: slot.id },
        data: { isBooked: true },
      });

      // 2. Create the appointment record
      const newAppointment = await tx.appointment.create({
        data: {
          patientId,
          doctorId: input.doctorId,
          hospitalId: doctor.hospitalId,
          slotDatetime: slotTime,
          notes: input.notes || null,
          status: 'PENDING',
          paymentStatus: 'UNPAID',
        },
        include: {
          doctor: {
            include: {
              user: {
                select: {
                  name: true,
                  avatarUrl: true,
                },
              },
            },
          },
          hospital: true,
        },
      });

      return newAppointment;
    });

    return appointment;
  }

  static async listAppointments(userId: string, role: Role) {
    const whereClause: any = {};

    if (role === 'PATIENT') {
      whereClause.patientId = userId;
    } else if (role === 'DOCTOR') {
      const doctor = await prisma.doctor.findUnique({
        where: { userId },
      });
      if (!doctor) {
        return [];
      }
      whereClause.doctorId = doctor.id;
    } else if (role === 'HOSPITAL_ADMIN') {
      // Manage appointments within affiliated hospital
      const hospitalAdminUser = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          doctor: true, // Placeholder check
        },
      });
      // Admin matching logic...
    }

    const appointments = await prisma.appointment.findMany({
      where: whereClause,
      include: {
        patient: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatarUrl: true,
          },
        },
        doctor: {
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
        hospital: true,
      },
      orderBy: {
        slotDatetime: 'desc',
      },
    });

    return appointments;
  }

  static async cancelAppointment(userId: string, role: Role, appointmentId: string) {
    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: {
        doctor: true,
      },
    });

    if (!appointment) {
      throw new Error('Appointment not found');
    }

    // Authority verification
    if (role === 'PATIENT' && appointment.patientId !== userId) {
      throw new Error('Unauthorized to cancel this appointment');
    }

    if (role === 'DOCTOR') {
      const doctor = await prisma.doctor.findUnique({
        where: { userId },
      });
      if (!doctor || appointment.doctorId !== doctor.id) {
        throw new Error('Unauthorized to cancel this appointment');
      }
    }

    if (appointment.status === 'CANCELLED') {
      throw new Error('Appointment is already cancelled');
    }

    const updatedAppointment = await prisma.$transaction(async (tx) => {
      // 1. Update appointment status
      const updated = await tx.appointment.update({
        where: { id: appointmentId },
        data: { status: 'CANCELLED' },
      });

      // 2. Locate and release the slot for re-booking
      const slot = await tx.doctorSlot.findFirst({
        where: {
          doctorId: appointment.doctorId,
          startTime: appointment.slotDatetime,
        },
      });

      if (slot) {
        await tx.doctorSlot.update({
          where: { id: slot.id },
          data: { isBooked: false },
        });
      }

      return updated;
    });

    return updatedAppointment;
  }
}
