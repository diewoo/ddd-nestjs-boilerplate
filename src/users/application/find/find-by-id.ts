import { User } from '../../domain/user.entity';
import { UserRepository } from '../../domain/user.repository';
import { Inject } from '@nestjs/common';
import { InjectionToken } from '../../InjectionToken';

export class FindById {
  constructor(
    @Inject(InjectionToken.USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}
