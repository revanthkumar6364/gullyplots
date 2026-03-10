import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchingService {
    constructor(private prisma: PrismaService) { }

    async generateMatches(requirementId: string) {
        const requirement = await (this.prisma as any).requirement.findUnique({
            where: { id: requirementId },
        });
        if (!requirement) return [];

        const plots = await (this.prisma as any).plot.findMany({
            include: { project: true },
            where: { availability: 'Available' }
        });

        const matches = plots.map(plot => {
            let score = 0;

            // Location (30%)
            if (plot.project.location === requirement.location) score += 30;

            // Budget (40%)
            const plotPriceLakhs = plot.price / 100000;
            if (plotPriceLakhs <= requirement.budgetMax && plotPriceLakhs >= requirement.budgetMin) {
                score += 40;
            } else if (plotPriceLakhs <= requirement.budgetMax * 1.1) {
                score += 20; // Within 10% over budget
            }

            // Size (20%)
            if (requirement.sizeMin && requirement.sizeMax) {
                if (plot.areaSqft >= requirement.sizeMin && plot.areaSqft <= requirement.sizeMax) {
                    score += 20;
                }
            } else {
                score += 20; // Any size
            }

            // Facing (10%)
            if (requirement.facing === 'Any' || plot.facing === requirement.facing) {
                score += 10;
            }

            return {
                plotId: plot.id,
                requirementId,
                score,
                status: score >= 50 ? 'high_match' : 'potential',
            };
        });

        // Save/Update matches in DB
        for (const match of matches) {
            if (match.score > 0) {
                await (this.prisma as any).match.upsert({
                    where: {
                        requirementId_plotId: {
                            requirementId: match.requirementId,
                            plotId: match.plotId
                        }
                    },
                    update: { score: match.score, status: match.status },
                    create: match,
                });
            }
        }

        return matches.sort((a, b) => b.score - a.score);
    }

    async recalculateMatchesForPlot(plotId: string) {
        const plot = await (this.prisma as any).plot.findUnique({
            where: { id: plotId },
            include: { project: true }
        });
        if (!plot || plot.availability !== 'Available') return;

        const requirements = await (this.prisma as any).requirement.findMany({
            where: { status: 'Active' }
        });

        for (const req of requirements) {
            let score = 0;
            // Location (30%)
            if (plot.project.location === req.location) score += 30;

            // Budget (40%)
            const plotPriceLakhs = plot.price / 100000;
            if (plotPriceLakhs <= req.budgetMax && plotPriceLakhs >= req.budgetMin) {
                score += 40;
            } else if (plotPriceLakhs <= req.budgetMax * 1.1) {
                score += 20;
            }

            // Size (20%)
            if (!req.sizeMin || (plot.areaSqft >= req.sizeMin && plot.areaSqft <= (req.sizeMax || 999999))) {
                score += 20;
            }

            // Facing (10%)
            if (req.facing === 'Any' || plot.facing === req.facing) {
                score += 10;
            }

            if (score > 0) {
                await (this.prisma as any).match.upsert({
                    where: { requirementId_plotId: { requirementId: req.id, plotId } },
                    update: { score, status: score >= 50 ? 'high_match' : 'potential' },
                    create: { requirementId: req.id, plotId, score, status: score >= 50 ? 'high_match' : 'potential' }
                });
            }
        }
    }
}
