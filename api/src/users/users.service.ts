import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findByPhone(phone: string) {
        return (this.prisma as any).user.findUnique({ where: { phone } });
    }

    async create(data: any) {
        return (this.prisma as any).user.create({ data });
    }

    async findOne(id: string) {
        return (this.prisma as any).user.findUnique({ where: { id } });
    }
}
