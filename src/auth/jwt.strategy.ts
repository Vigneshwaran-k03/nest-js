import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { AdminService } from '../admin/admin.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(private adminService: AdminService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key', // In production, use environment variable
    });
  }

  async validate(payload: any) {
    this.logger.debug(`Validating JWT payload: ${JSON.stringify(payload)}`);

    const { username } = payload;
    const admin = await this.adminService.findByUsernameOrEmail(username);

    if (!admin) {
      this.logger.error(`Admin not found for identifier: ${username}`);
      throw new UnauthorizedException('Invalid token');
    }

    this.logger.debug(`JWT validation successful for admin: ${admin.username}`);
    return { id: admin._id, username: admin.username };
  
  }
}