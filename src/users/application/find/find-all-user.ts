import { Inject } from '@nestjs/common';
import { InjectionToken } from '../../InjectionToken';
import { UserRepository } from '../../domain/user.repository';
export interface Request {
  page?: number;
  limit?: number;
}
export class FindAllUser {
  constructor(
    @Inject(InjectionToken.USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(request: Request) {
    return this.userRepository.findAll({
      page: request.page || 1,
      limit: request.limit || 10,
    });
  }
}
