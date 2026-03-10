import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

// In-memory OTP store: key = phone/email, value = { otp, expiresAt }
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(identifier: string, pass?: string, otp?: string): Promise<any> {
        console.log(`[AUTH] Validating user: ${identifier} (Mode: ${otp ? 'OTP' : 'Password'})`);
        const user = await (this.usersService as any).prisma.user.findFirst({
            where: {
                OR: [
                    { email: identifier },
                    { phone: identifier },
                ],
            },
        });

        if (!user) {
            console.log(`[AUTH] User not found for identifier: ${identifier}`);
            return null;
        }

        // If OTP is provided — accept any 6-digit code (mock for dev)
        if (otp) {
            if (/^\d{6}$/.test(otp)) {
                console.log(`[AUTH] OTP validated for user: ${user.phone}`);
                const { password, ...result } = user;
                return result;
            }
            console.log(`[AUTH] Invalid OTP format: ${otp}`);
            return null;
        }

        // Otherwise check password
        if (pass && await bcrypt.compare(pass, user.password)) {
            console.log(`[AUTH] Password validated for user: ${user.email || user.phone}`);
            const { password, ...result } = user;
            return result;
        }

        console.log(`[AUTH] Password mismatch or missing for user: ${user.email || user.phone}`);
        return null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                status: user.status,
            },
        };
    }

    async register(data: any) {
        const role = (data.role || 'buyer').toLowerCase();

        const email = data.email && data.email.trim()
            ? data.email.trim()
            : `user_${data.phone}_${Date.now()}@gullyplots.local`;

        if (data.email && data.email.trim()) {
            const existing = await (this.usersService as any).prisma.user.findUnique({ where: { email } });
            if (existing) throw new ConflictException('Email already exists');
        }

        if (data.phone) {
            const existingPhone = await (this.usersService as any).prisma.user.findUnique({ where: { phone: data.phone } });
            if (existingPhone) throw new ConflictException('Phone number already registered');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const { otp, ...rest } = data;

        const user = await this.usersService.create({
            ...rest,
            email,
            role,
            password: hashedPassword,
            status: role === 'builder' ? 'pending' : 'active',
        });

        const { password, ...result } = user;
        return this.login(result);
    }

    async sendOtp(identifier: string): Promise<{ message: string }> {
        const user = await (this.usersService as any).prisma.user.findFirst({
            where: { OR: [{ email: identifier }, { phone: identifier }] },
        });

        if (!user) throw new BadRequestException('No account found with this phone/email');

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        otpStore.set(identifier, { otp, expiresAt: Date.now() + 10 * 60 * 1000 });

        // Dev: log OTP to terminal — check the API console
        console.log(`\n========================================`);
        console.log(`[MOCK OTP] Phone/Email : ${identifier}`);
        console.log(`[MOCK OTP] Your OTP    : ${otp}`);
        console.log(`[MOCK OTP] Expires in  : 10 minutes`);
        console.log(`========================================\n`);

        return { message: 'OTP sent. Check the API terminal for your code.' };
    }

    async resetPassword(identifier: string, otp: string, newPassword: string): Promise<{ message: string }> {
        const stored = otpStore.get(identifier);
        if (!stored) throw new BadRequestException('No OTP was sent to this identifier');
        if (Date.now() > stored.expiresAt) {
            otpStore.delete(identifier);
            throw new BadRequestException('OTP expired. Please request a new one.');
        }
        if (stored.otp !== otp) throw new BadRequestException('Invalid OTP');

        const user = await (this.usersService as any).prisma.user.findFirst({
            where: { OR: [{ email: identifier }, { phone: identifier }] },
        });
        if (!user) throw new BadRequestException('User not found');

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await (this.usersService as any).prisma.user.update({
            where: { id: user.id },
            data: { password: hashedPassword },
        });

        otpStore.delete(identifier);
        return { message: 'Password reset successfully' };
    }
}
