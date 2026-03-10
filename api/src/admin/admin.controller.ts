import { Controller, Get, Post, Body, Param, UseGuards, Put } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Get('builders')
    listBuilders() {
        return this.adminService.listBuilders();
    }

    @Put('builders/:id/status')
    updateStatus(@Param('id') id: string, @Body() body: { status: string, reason?: string }) {
        return this.adminService.updateBuilderStatus(id, body.status, body.reason);
    }
}
