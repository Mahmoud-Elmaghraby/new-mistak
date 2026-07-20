import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGradeLevelDto, UpdateGradeLevelDto } from './dto/grade-level.dto';

@Injectable()
export class GradeLevelService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateGradeLevelDto) {
    return this.prisma.gradeLevel.create({ data: dto });
  }

  findAllActive() {
    return this.prisma.gradeLevel.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    });
  }

  findAll() {
    return this.prisma.gradeLevel.findMany({ orderBy: { order: 'asc' } });
  }

  async update(id: string, dto: UpdateGradeLevelDto) {
    await this.ensureExists(id);
    return this.prisma.gradeLevel.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    return this.prisma.gradeLevel.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    const grade = await this.prisma.gradeLevel.findUnique({ where: { id } });
    if (!grade) throw new NotFoundException('الصف الدراسي مش موجود');
  }
}
