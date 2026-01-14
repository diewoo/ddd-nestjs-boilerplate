import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class MockAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      throw new UnauthorizedException('Missing Authorization header');
    }

    // In a real app, this would validate a JWT.
    // Here we just check for a specific mock string.
    if (authHeader !== 'mock_token') {
      throw new UnauthorizedException('Invalid mock token');
    }

    // Attach a mock user to the request
    request['user'] = {
      id: 'mock-user-id',
      email: 'mock@example.com',
      roles: ['user'],
    };

    return true;
  }
}
