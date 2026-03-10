import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { RequirementsService } from './requirements.service';
import { MatchingService } from '../matching/matching.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('requirements')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RequirementsController {
    constructor(
        private readonly requirementsService: RequirementsService,
        private readonly matchingService: MatchingService,
    ) { }

    @Roles('buyer')
    @Post()
    async create(@Request() req, @Body() data: any) {
        const requirement = await this.requirementsService.create(req.user.id, data);
        // Auto-generate matches when requirement is created
        await this.matchingService.generateMatches(requirement.id);
        return requirement;
    }

    @Roles('buyer')
    @Get()
    findAll(@Request() req) {
        return this.requirementsService.findAll(req.user.id);
    }

    @Roles('buyer')
    @Get(':id/matches')
    getMatches(@Param('id') id: string) {
        return this.matchingService.generateMatches(id);
    }
}
