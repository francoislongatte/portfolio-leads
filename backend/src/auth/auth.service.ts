import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(email: string, password: string) {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

    if (!adminEmail || !adminPasswordHash) {
      throw new UnauthorizedException('Admin account is not configured');
    }

    const emailMatches = email.toLowerCase() === adminEmail.toLowerCase();
    const passwordMatches = emailMatches && (await bcrypt.compare(password, adminPasswordHash));

    if (!emailMatches || !passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = await this.jwtService.signAsync({ sub: adminEmail, email: adminEmail });
    return { accessToken };
  }
}
