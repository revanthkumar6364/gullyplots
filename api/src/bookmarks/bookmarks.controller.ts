import { Controller, Get, Post, Param, UseGuards, Request } from '@nestjs/common';
import { BookmarksService } from './bookmarks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('bookmarks')
@UseGuards(JwtAuthGuard)
export class BookmarksController {
    constructor(private readonly bookmarksService: BookmarksService) { }

    @Post(':plotId')
    toggleBookmark(@Request() req, @Param('plotId') plotId: string) {
        return this.bookmarksService.toggleBookmark(req.user.id, plotId);
    }

    @Get()
    getBookmarks(@Request() req) {
        return this.bookmarksService.getBookmarks(req.user.id);
    }
}
