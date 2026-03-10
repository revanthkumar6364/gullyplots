import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProjectsService {
    constructor(private prisma: PrismaService) { }

    async create(builderId: string, data: any) {
        return (this.prisma as any).project.create({
            data: {
                ...data,
                builderId,
            },
        });
    }

    async findAll(builderId?: string) {
        const where = builderId ? { builderId } : {};
        return (this.prisma as any).project.findMany({
            where,
            include: {
                plots: true,
            },
        });
    }

    async findOne(id: string) {
        const project = await (this.prisma as any).project.findUnique({
            where: { id },
            include: {
                plots: true,
            },
        });
        if (!project) throw new NotFoundException('Project not found');
        return project;
    }
}
