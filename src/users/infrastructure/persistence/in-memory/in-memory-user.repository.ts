import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../../../domain/user.entity';
import { UserRepository } from '../../../domain/user.repository';

@Injectable()
export class InMemoryUserRepository implements UserRepository {
  private readonly users: Map<string, User> = new Map();

  constructor() {
    // Seed a mock user
    const mockUser = new User({
      id: 'mock-user-id',
      email: 'mock@example.com',
      name: 'Mock User',
      roles: ['user'],
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    this.users.set(mockUser.id, mockUser);
  }

  async findAll({
    page,
    limit,
  }: {
    page: number;
    limit: number;
  }): Promise<User[]> {
    const start = (page - 1) * limit;
    const end = start + limit;
    return Array.from(this.users.values()).slice(start, end);
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async create(entity: User): Promise<User> {
    if (this.users.has(entity.id)) {
      throw new Error('User already exists');
    }
    this.users.set(entity.id, entity);
    return entity;
  }

  async update(id: string, entity: Partial<User>): Promise<User> {
    const existing = this.users.get(id);
    if (!existing) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    const updated = new User({ ...existing, ...entity, updatedAt: new Date() });
    this.users.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    this.users.delete(id);
  }
}
