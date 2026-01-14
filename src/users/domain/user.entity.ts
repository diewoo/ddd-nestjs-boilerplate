import { EntityBase } from '../../shared/domain/entity.base';

export class User extends EntityBase {
  email: string;
  name: string;
  roles: string[];

  constructor(props: Partial<User>) {
    super(props);
    Object.assign(this, props);
  }
}
