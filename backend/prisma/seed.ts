import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Clean existing records
  await prisma.refreshToken.deleteMany({});
  await prisma.appointment.deleteMany({});
  await prisma.doctorSlot.deleteMany({});
  await prisma.doctor.deleteMany({});
  await prisma.hospital.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('Cleaned database.');

  // Password Hash for mock accounts
  const passwordHash = await bcrypt.hash('password123', 12);

  // 2. Create Hospitals (storing array lists as comma-separated strings for SQLite)
  const hospitalIstiqlol = await prisma.hospital.create({
    data: {
      name: 'Istiqlol Medical Complex',
      address: 'Firdavsi District, Nemat Karabaev St 48',
      city: 'Dushanbe',
      lat: 38.5358,
      lng: 68.7788,
      rating: 4.8,
      departments: 'Cardiology, Pediatrics, Neurology, Surgery, General Medicine',
      services: 'MRI, X-Ray, Emergency 24/7, Laboratory, Pharmacy',
      photoUrl: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=600&auto=format&fit=crop',
      phone: '+992 372 21 0303',
    },
  });

  const hospitalShifo = await prisma.hospital.create({
    data: {
      name: 'Shifo Diagnostic Center',
      address: 'Sino District, Somoni Ave 54',
      city: 'Dushanbe',
      lat: 38.5732,
      lng: 68.7562,
      rating: 4.6,
      departments: 'Ophthalmology, Dermatology, Gastroenterology, Urology',
      services: 'Diagnostics, Laser Treatment, Physiotherapy, Ultrasound',
      photoUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop',
      phone: '+992 446 00 1515',
    },
  });

  const hospitalKhujand = await prisma.hospital.create({
    data: {
      name: 'Sogd Regional Hospital',
      address: 'Rakhmon Nabiev St 12',
      city: 'Khujand',
      lat: 40.2833,
      lng: 69.6167,
      rating: 4.5,
      departments: 'General Surgery, Obstetrics, Gynaecology, Orthopedics',
      services: 'Inpatient Care, Lab Tests, Ambulance Service',
      photoUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop',
      phone: '+992 3422 6 1212',
    },
  });

  console.log('Created hospitals.');

  // 3. Create Patient User
  const patientUser = await prisma.user.create({
    data: {
      email: 'patient@medbook.tj',
      name: 'Dilnoza Salimova',
      phone: '+992 901 23 4567',
      passwordHash,
      role: 'PATIENT',
      language: 'RU',
      darkMode: false,
    },
  });

  // 3.5. Create Super Admin User
  const adminPasswordHash = await bcrypt.hash('adminpassword123', 12);
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@medbook.tj',
      name: 'MedBook Administrator',
      phone: '+992 900 00 0000',
      passwordHash: adminPasswordHash,
      role: 'SUPER_ADMIN',
      language: 'RU',
      darkMode: true,
    },
  });

  // 4. Create Doctor Users & Profiles
  // Doctor 1: Cardiologist at Istiqlol
  const doctorUser1 = await prisma.user.create({
    data: {
      email: 'rustam@medbook.tj',
      name: 'Dr. Rustam Davlatov',
      phone: '+992 931 11 2233',
      passwordHash,
      role: 'DOCTOR',
      language: 'TJ',
      avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
    },
  });

  const doctor1 = await prisma.doctor.create({
    data: {
      userId: doctorUser1.id,
      specialisation: 'Cardiologist',
      experienceYears: 18,
      consultationFee: 150.0,
      hospitalId: hospitalIstiqlol.id,
      bio: 'Leading cardiologist in Dushanbe with over 18 years of experience in treating cardiovascular diseases. Specialist in heart failure, echocardiography, and arterial hypertension treatment.',
      isVerified: true,
      photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200&auto=format&fit=crop',
      rating: 4.9,
    },
  });

  // Doctor 2: Pediatrician at Istiqlol
  const doctorUser2 = await prisma.user.create({
    data: {
      email: 'parvina@medbook.tj',
      name: 'Dr. Parvina Sodiqova',
      phone: '+992 935 55 6677',
      passwordHash,
      role: 'DOCTOR',
      language: 'RU',
      avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=200&auto=format&fit=crop',
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      userId: doctorUser2.id,
      specialisation: 'Pediatrician',
      experienceYears: 12,
      consultationFee: 100.0,
      hospitalId: hospitalIstiqlol.id,
      bio: 'Caring and dedicated pediatrician committed to child health. Specializes in child growth and development, pediatric immunization, and chronic child illness management.',
      isVerified: true,
      photoUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=200&auto=format&fit=crop',
      rating: 4.8,
    },
  });

  // Doctor 3: Dermatologist at Shifo
  const doctorUser3 = await prisma.user.create({
    data: {
      email: 'daler@medbook.tj',
      name: 'Dr. Daler Rahimov',
      phone: '+992 907 88 9900',
      passwordHash,
      role: 'DOCTOR',
      language: 'EN',
      avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop',
    },
  });

  const doctor3 = await prisma.doctor.create({
    data: {
      userId: doctorUser3.id,
      specialisation: 'Dermatologist',
      experienceYears: 8,
      consultationFee: 120.0,
      hospitalId: hospitalShifo.id,
      bio: 'Expert dermatologist specializing in skin care, acne treatment, eczema, and mole checks. Fluent in Russian and English.',
      isVerified: true,
      photoUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop',
      rating: 4.7,
    },
  });

  console.log('Created doctors.');

  // 5. Create Slots for Doctors (Today & Tomorrow)
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const slotTimes = [
    { start: '09:00', end: '09:30' },
    { start: '10:00', end: '10:30' },
    { start: '11:00', end: '11:30' },
    { start: '14:00', end: '14:30' },
    { start: '15:00', end: '15:30' },
    { start: '16:00', end: '16:30' },
  ];

  const doctorsList = [doctor1, doctor2, doctor3];

  for (const doc of doctorsList) {
    // Generate slots for today
    for (const time of slotTimes) {
      const startTime = new Date(today);
      const [sh, sm] = time.start.split(':');
      startTime.setHours(parseInt(sh), parseInt(sm), 0, 0);

      const endTime = new Date(today);
      const [eh, em] = time.end.split(':');
      endTime.setHours(parseInt(eh), parseInt(em), 0, 0);

      // Only add slot if start time is in the future
      if (startTime > new Date()) {
        await prisma.doctorSlot.create({
          data: {
            doctorId: doc.id,
            startTime,
            endTime,
            isBooked: false,
          },
        });
      }
    }

    // Generate slots for tomorrow
    for (const time of slotTimes) {
      const startTime = new Date(tomorrow);
      const [sh, sm] = time.start.split(':');
      startTime.setHours(parseInt(sh), parseInt(sm), 0, 0);

      const endTime = new Date(tomorrow);
      const [eh, em] = time.end.split(':');
      endTime.setHours(parseInt(eh), parseInt(em), 0, 0);

      await prisma.doctorSlot.create({
        data: {
          doctorId: doc.id,
          startTime,
          endTime,
          isBooked: false,
        },
      });
    }
  }

  console.log('Created doctor slots.');
  console.log('Seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
