import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGroupDto, UpdateGroupDto } from './dto/group.dto';
import { BookingStatus } from '../generated/prisma/enums';

@Injectable()
export class GroupService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateGroupDto) {
    return this.prisma.group.create({
      data: {
        name: dto.name,
        days: dto.days,
        startTime: dto.startTime,
        endTime: dto.endTime,
        mode: dto.mode,
        gradeLevelId: dto.gradeLevelId,
        capacity: dto.capacity ?? 10,
      },
    });
  }

  async findAvailable() {
    const groups = await this.prisma.group.findMany({
      where: { isActive: true },
      include: {
        gradeLevel: true,
        _count: {
          select: { bookings: { where: { status: { not: BookingStatus.CANCELLED } } } },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    return groups.map((g) => ({
      id: g.id,
      name: g.name,
      days: g.days,
      startTime: g.startTime,
      endTime: g.endTime,
      mode: g.mode,
      gradeLevel: g.gradeLevel,
      capacity: g.capacity,
      spotsLeft: Math.max(g.capacity - g._count.bookings, 0),
    }));
  }

  findAll() {
    return this.prisma.group.findMany({
      include: {
        gradeLevel: true,
        _count: {
          select: { bookings: { where: { status: { not: BookingStatus.CANCELLED } } } },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async update(id: string, dto: UpdateGroupDto) {
    await this.ensureExists(id);
    return this.prisma.group.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    return this.prisma.group.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    const group = await this.prisma.group.findUnique({ where: { id } });
    if (!group) throw new NotFoundException('المجموعة مش موجودة');
  }
}
