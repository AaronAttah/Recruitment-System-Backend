import { User } from '../model/user.model';

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return User.findOne({ where: { email } });
  }

  async create(data: { email: string; passwordHash: string; firstName?: string; lastName?: string }): Promise<User> {
    return User.create(data);
  }
}




