import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { SessionType, BookingStatus } from '../generated/prisma/enums';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class BookingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notification: NotificationService,
  ) {}

  async create(dto: CreateBookingDto) {
    if (dto.sessionType === SessionType.MONTHLY) {
      return this.createGroupBooking(dto);
    }
    return this.createRequestBooking(dto);
  }

  private async createGroupBooking(dto: CreateBookingDto) {
    if (!dto.groupId) {
      throw new BadRequestException('لازم تختار مجموعة للاشتراك الشهري');
    }

    return this.prisma.$transaction(async (tx) => {
      const group = await tx.group.findUnique({
        where: { id: dto.groupId },
        include: {
          _count: {
            select: { bookings: { where: { status: { not: BookingStatus.CANCELLED } } } },
          },
        },
      });

      if (!group || !group.isActive) {
        throw new NotFoundException('المجموعة دي مش متاحة');
      }
      if (group._count.bookings >= group.capacity) {
        throw new ConflictException('المجموعة دي كاملة العدد، اختار مجموعة تانية');
      }

      const student = await tx.student.upsert({
        where: { phone: dto.studentPhone },
        update: { name: dto.studentName, grade: dto.grade },
        create: { name: dto.studentName, phone: dto.studentPhone, grade: dto.grade },
      });

      const booking = await tx.booking.create({
        data: {
          studentId: student.id,
          groupId: dto.groupId,
          sessionType: dto.sessionType,
          preferredMode: dto.preferredMode,
        },
        include: { student: true, group: true },
      });

      // Fire-and-forget notification
      this.notification.notifyNewBooking({
        studentName: dto.studentName,
        studentPhone: dto.studentPhone,
        grade: dto.grade,
        preferredMode: dto.preferredMode,
      }).catch(() => {});

      return booking;
    });
  }

  private async createRequestBooking(dto: CreateBookingDto) {
    const student = await this.prisma.student.upsert({
      where: { phone: dto.studentPhone },
      update: { name: dto.studentName, grade: dto.grade },
      create: { name: dto.studentName, phone: dto.studentPhone, grade: dto.grade },
    });

    const booking = await this.prisma.booking.create({
      data: {
        studentId: student.id,
        sessionType: dto.sessionType,
        preferredMode: dto.preferredMode,
      },
      include: { student: true, group: true },
    });

    // Fire-and-forget notification
    this.notification.notifyNewBooking({
      studentName: dto.studentName,
      studentPhone: dto.studentPhone,
      grade: dto.grade,
      preferredMode: dto.preferredMode,
    }).catch(() => {});

    return booking;
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { student: true, group: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: { student: true, group: true },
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
        ...(dto.status && { status: dto.status }),
      },
      include: { student: true, group: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.booking.delete({ where: { id } });
  }
}
