import { Injectable, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MatchingService } from '../matching/matching.service';

@Injectable()
export class PlotsService {
    constructor(
        private prisma: PrismaService,
        @Inject(forwardRef(() => MatchingService))
        private matchingService: MatchingService,
    ) { }

    async create(projectId: string, data: any) {
        const { length, breadth, unit } = data;
        const { sqft, sqm } = this.calcArea(length, breadth, unit);

        const plot = await (this.prisma as any).plot.create({
            data: {
                ...data,
                projectId,
                areaSqft: sqft,
                areaSqm: sqm,
            },
        });
        await this.matchingService.recalculateMatchesForPlot(plot.id);
        return plot;
    }

    async update(id: string, data: any) {
        const updateData = { ...data };
        if (data.length && data.breadth) {
            const { sqft, sqm } = this.calcArea(data.length, data.breadth, data.unit || 'Feet');
            updateData.areaSqft = sqft;
            updateData.areaSqm = sqm;
        }

        const plot = await (this.prisma as any).plot.update({
            where: { id },
            data: updateData,
        });
        await this.matchingService.recalculateMatchesForPlot(plot.id);
        return plot;
    }

    async findAll(projectId?: string) {
        const where = projectId ? { projectId } : {};
        return (this.prisma as any).plot.findMany({ where });
    }

    async bulkCreate(projectId: string, plots: any[]) {
        const data = plots.map(plot => {
            const { sqft, sqm } = this.calcArea(plot.length, plot.breadth, plot.unit || 'Feet');
            return {
                ...plot,
                projectId,
                areaSqft: sqft,
                areaSqm: sqm,
                availability: plot.availability || 'Available',
            };
        });

        return (this.prisma as any).plot.createMany({
            data,
            skipDuplicates: true,
        });
    }

    private calcArea(l: number, b: number, unit: string) {
        const sqft = unit === 'Feet' ? l * b : l * b * 10.7639;
        const sqm = unit === 'Metre' ? l * b : l * b * 0.0929;
        return {
            sqft: Math.round(sqft * 100) / 100,
            sqm: Math.round(sqm * 100) / 100
        };
    }
}
