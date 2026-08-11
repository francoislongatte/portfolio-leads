import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { UpdateSubmissionDto } from './dto/update-submission.dto';

@Injectable()
export class SubmissionsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.submission.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: number) {
    const submission = await this.prisma.submission.findUnique({ where: { id } });
    if (!submission) {
      throw new NotFoundException(`Submission ${id} not found`);
    }
    return submission;
  }

  create(dto: CreateSubmissionDto) {
    return this.prisma.submission.create({ data: dto });
  }

  async update(id: number, dto: UpdateSubmissionDto) {
    await this.findOne(id);
    return this.prisma.submission.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.submission.delete({ where: { id } });
  }
}
