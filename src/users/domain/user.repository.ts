import { Repository } from '../../shared/domain/repository.abstract';
import { User } from './user.entity';

export abstract class UserRepository extends Repository<User> {
  abstract findByEmail(email: string): Promise<User | null>;
}
