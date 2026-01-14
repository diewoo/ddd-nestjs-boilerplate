export abstract class Repository<T> {
  abstract findAll({
    page,
    limit,
  }: {
    page: number;
    limit: number;
  }): Promise<T[]>;
  abstract findById(id: string): Promise<T | null>;
  abstract create(entity: T): Promise<T>;
  abstract update(id: string, entity: Partial<T>): Promise<T>;
  abstract delete(id: string): Promise<void>;
}
