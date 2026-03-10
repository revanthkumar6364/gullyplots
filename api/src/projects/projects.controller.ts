import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('projects')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    @Roles('builder', 'admin')
    @Post()
    create(@Request() req, @Body() data: any) {
        return this.projectsService.create(req.user.id, data);
    }

    @Roles('builder', 'admin')
    @Get()
    findAll(@Request() req) {
        const builderId = req.user.role === 'builder' ? req.user.id : undefined;
        return this.projectsService.findAll(builderId);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.projectsService.findOne(id);
    }
}
