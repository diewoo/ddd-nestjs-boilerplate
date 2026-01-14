export abstract class EntityBase {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(props: Partial<EntityBase>) {
    Object.assign(this, props);
  }
}
