import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) { }

    async listBuilders() {
        return (this.prisma as any).user.findMany({
            where: { role: 'builder' },
            include: { projects: true }
        });
    }

    async updateBuilderStatus(id: string, status: string, reason?: string) {
        const user = await (this.prisma as any).user.findUnique({ where: { id } });
        if (!user) throw new NotFoundException('Builder not found');

        const history = user.suspensionHistory ? (user.suspensionHistory as any[]) : [];
        if (reason) {
            history.push({
                action: status,
                reason,
                date: new Date().toISOString(),
                by: 'Admin'
            });
        }

        return (this.prisma as any).user.update({
            where: { id },
            data: {
                status,
                suspensionHistory: history
            }
        });
    }
}
