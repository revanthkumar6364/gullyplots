import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RequirementsService {
    constructor(private prisma: PrismaService) { }

    async create(buyerId: string, data: any) {
        return (this.prisma as any).requirement.create({
            data: {
                ...data,
                buyerId,
            },
        });
    }

    async findAll(buyerId: string) {
        return (this.prisma as any).requirement.findMany({
            where: { buyerId },
            include: {
                matches: {
                    include: {
                        plot: {
                            include: {
                                project: true
                            }
                        }
                    }
                }
            }
        });
    }

    async findOne(id: string) {
        return (this.prisma as any).requirement.findUnique({
            where: { id },
            include: {
                matches: {
                    include: {
                        plot: true
                    }
                }
            }
        });
    }
}
