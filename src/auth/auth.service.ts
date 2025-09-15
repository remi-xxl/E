import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { SignupDto } from './dto';
import { Role } from '@prisma/client';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}
  async signup(dto: SignupDto) {
    const passwordHash = await argon2.hash(dto.password);
    // checking if users already exists
    const userExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (userExists) {
      throw new BadRequestException('email already exists');
    }
    let role: Role = dto.role || Role.EMPLOYEE;

    if (role === Role.MANAGER) {
      if (dto.inviteCode !== this.config.get<string>('INVITE_CODE_MANAGER')) {
        throw new BadRequestException('Invalid invite code for manager role');
      }
    }
    if (role === Role.ADMIN) {
      if (dto.inviteCode !== this.config.get<string>('INVITE_CODE_ADMIN')) {
        throw new BadRequestException('Invalid invite code for admin role');
      }
    }
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: passwordHash,
        role: dto.role ?? 'EMPLOYEE',
      },
    });
    return this.signToken(user.id, user.email, user.role);
  }
  async signToken(
    userId: number,
    email: string,
    role: string,
  ): Promise<{ access_token: string }> {
    const payload = {
      sub: userId,
      email,
      role,
    };
    const secret = this.config.get('JWT_SECRET');
    const token = await this.jwt.signAsync(payload, {
      expiresIn: '1d',
      secret: secret,
    });
    return { access_token: token };
  }
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });
    if (!user) throw new ForbiddenException('Credentials Incorrect');
    const pwMatches = await argon2.verify(user.password, dto.password);
    if (!pwMatches) {
      throw new ForbiddenException('Credentials Incorrect');
    }
    return this.signToken(user.id, user.email, user.role);
  }
}
