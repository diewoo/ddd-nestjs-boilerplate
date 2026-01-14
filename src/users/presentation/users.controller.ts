import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { MockAuthGuard } from '../../auth/presentation/guards/mock-auth.guard';
import { FindAllUser } from '../application/find/find-all-user';
import { FindAllUsersDto } from './dto/find-all-users.dto';

@ApiTags('users')
@ApiSecurity('mock_auth')
@Controller('users')
export class UsersController {
  constructor(private readonly findAllUser: FindAllUser) {}

  @Get('profile')
  @UseGuards(MockAuthGuard)
  @ApiOperation({ summary: 'Get all users with pagination' })
  @ApiResponse({ status: 200, description: 'Return all users.' })
  async getProfile(@Query() query: FindAllUsersDto) {
    return this.findAllUser.execute({
      page: query.page,
      limit: query.limit,
    });
  }
}
