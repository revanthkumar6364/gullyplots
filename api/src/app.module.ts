import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from './prisma/prisma.service';
import { AuthService } from './auth/auth.service';
import { UsersService } from './users/users.service';
import { AuthController } from './auth/auth.controller';
import { ProjectsService } from './projects/projects.service';
import { ProjectsController } from './projects/projects.controller';
import { PlotsService } from './plots/plots.service';
import { PlotsController } from './plots/plots.controller';
import { RequirementsService } from './requirements/requirements.service';
import { RequirementsController } from './requirements/requirements.controller';
import { MatchingService } from './matching/matching.service';
import { JwtStrategy } from './auth/jwt.strategy';

import { BookmarksService } from './bookmarks/bookmarks.service';
import { BookmarksController } from './bookmarks/bookmarks.controller';
import { AdminService } from './admin/admin.service';
import { AdminController } from './admin/admin.controller';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        PassportModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'gullyplots_secret_key_12345',
            signOptions: { expiresIn: '7d' },
        }),
    ],
    controllers: [
        AuthController,
        ProjectsController,
        PlotsController,
        RequirementsController,
        BookmarksController,
        AdminController
    ],
    providers: [
        PrismaService,
        AuthService,
        UsersService,
        ProjectsService,
        PlotsService,
        RequirementsService,
        MatchingService,
        BookmarksService,
        AdminService,
        JwtStrategy,
    ],
})
export class AppModule { }
