import { Module } from '@nestjs/common';
import { InjectionToken } from './InjectionToken';
import { AuthModule } from '../auth/auth.module';
import { FindAllUser } from './application/find/find-all-user';
import { FindById } from './application/find/find-by-id';

import { UsersController } from './presentation/users.controller';
import { InMemoryUserRepository } from './infrastructure/persistence/in-memory/in-memory-user.repository';
import { Provider } from '@nestjs/common';

const infrastructure: Provider[] = [
  {
    provide: InjectionToken.USER_REPOSITORY,
    useClass: InMemoryUserRepository,
  },
];

const application = [FindAllUser, FindById];

@Module({
  imports: [AuthModule],
  controllers: [UsersController],
  providers: [...infrastructure, ...application],
  exports: [...infrastructure, ...application],
})
export class UsersModule {}
