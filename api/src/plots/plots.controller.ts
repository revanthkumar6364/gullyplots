import { Controller, Get, Post, Body, UseGuards, Request, Param, Put, Query } from '@nestjs/common';
import { PlotsService } from './plots.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('plots')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PlotsController {
    constructor(private readonly plotsService: PlotsService) { }

    @Roles('builder', 'admin')
    @Post()
    create(@Body() data: any) {
        return this.plotsService.create(data.projectId, data);
    }

    @Roles('builder', 'admin')
    @Put(':id')
    update(@Param('id') id: string, @Body() data: any) {
        return this.plotsService.update(id, data);
    }

    @Get()
    findAll(@Query('projectId') projectId: string) {
        return this.plotsService.findAll(projectId);
    }
}
