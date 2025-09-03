import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async ensureUser(discordId: string): Promise<User> {
    const existing = await this.userModel.findOne({ discordId }).exec();
    if (existing) {
      if (!existing.isActive) {
        existing.isActive = true;
        await existing.save();
      }
      return existing;
    }
    const created = new this.userModel({ discordId });
    return await created.save();
  }

  async getUser(discordId: string): Promise<User | null> {
    return await this.userModel.findOne({ discordId, isActive: true }).exec();
  }

  async updateUser(
    discordId: string,
    updates: Partial<User>,
  ): Promise<User | null> {
    return await this.userModel
      .findOneAndUpdate({ discordId }, updates, { new: true })
      .exec();
  }

  async deactivateUser(discordId: string): Promise<boolean> {
    const res = await this.userModel
      .updateOne({ discordId }, { $set: { isActive: false } })
      .exec();
    return res.modifiedCount > 0;
  }

  async getAllActiveUsers(): Promise<User[]> {
    return await this.userModel.find({ isActive: true }).exec();
  }
}
