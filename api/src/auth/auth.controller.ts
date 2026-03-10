import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() body: any) {
        const user = await this.authService.validateUser(body.phone, body.password, body.otp);
        if (!user) throw new UnauthorizedException('Invalid credentials');
        return this.authService.login(user);
    }

    @Post('register')
    async register(@Body() body: any) {
        return this.authService.register(body);
    }

    @Post('send-otp')
    async sendOtp(@Body() body: { identifier: string }) {
        return this.authService.sendOtp(body.identifier);
    }

    @Post('reset-password')
    async resetPassword(@Body() body: { identifier: string; otp: string; newPassword: string }) {
        return this.authService.resetPassword(body.identifier, body.otp, body.newPassword);
    }
}

