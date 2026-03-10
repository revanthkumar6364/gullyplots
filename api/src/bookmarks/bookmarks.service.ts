import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookmarksService {
    constructor(private prisma: PrismaService) { }

    async toggleBookmark(userId: string, plotId: string) {
        const existing = await (this.prisma as any).bookmark.findUnique({
            where: {
                userId_plotId: { userId, plotId }
            }
        });

        if (existing) {
            await (this.prisma as any).bookmark.delete({
                where: { id: existing.id }
            });
            // Decrement shortlist count
            await (this.prisma as any).plot.update({
                where: { id: plotId },
                data: { shortlistCount: { decrement: 1 } }
            });
            return { bookmarked: false };
        } else {
            await (this.prisma as any).bookmark.create({
                data: { userId, plotId }
            });
            // Increment shortlist count
            await (this.prisma as any).plot.update({
                where: { id: plotId },
                data: { shortlistCount: { increment: 1 } }
            });
            return { bookmarked: true };
        }
    }

    async getBookmarks(userId: string) {
        return (this.prisma as any).bookmark.findMany({
            where: { userId },
            include: {
                plot: {
                    include: { project: true }
                }
            }
        });
    }
}
