import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

@Injectable()
export class BookingService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateBookingDto) {
    const student = await this.prisma.student.upsert({
      where: { phone: dto.studentPhone },
      update: { name: dto.studentName, grade: dto.grade },
      create: {
        name: dto.studentName,
        phone: dto.studentPhone,
        grade: dto.grade,
      },
    });

    return this.prisma.booking.create({
      data: {
        studentId: student.id,
        sessionType: dto.sessionType,
        date: new Date(dto.date),
        timeSlot: dto.timeSlot,
      },
      include: { student: true },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { student: true },
      orderBy: { date: 'asc' },
    });
  }

  async findOne(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: { student: true },
    });
    if (!booking) throw new NotFoundException(`الحجز رقم ${id} مش موجود`);
    return booking;
  }

  async update(id: string, dto: UpdateBookingDto) {
    await this.findOne(id);
    return this.prisma.booking.update({
      where: { id },
      data: {
        ...(dto.sessionType && { sessionType: dto.sessionType }),
        ...(dto.date && { date: new Date(dto.date) }),
        ...(dto.timeSlot && { timeSlot: dto.timeSlot }),
        ...(dto.status && { status: dto.status }),
      },
      include: { student: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.booking.delete({ where: { id } });
  }
}
