import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { StoreItem } from './store-item.schema';
import { FavoriteSkin } from './favorite-skin.schema';
import { ValorantService } from '../valorant/valorant.service';
import { UserService } from '../user/user.service';

@Injectable()
export class StoreService {
  constructor(
    @InjectModel(StoreItem.name)
    private storeItemModel: Model<StoreItem>,
    @InjectModel(FavoriteSkin.name)
    private favoriteSkinModel: Model<FavoriteSkin>,
    private valorantService: ValorantService,
    private userService: UserService,
  ) {}

  async getUserStore(userId: string): Promise<StoreItem[]> {
    return await this.storeItemModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async updateUserStore(userId: string): Promise<void> {
    const user = await this.userService.getUser(userId);
    if (!user) return;

    const storeItems = await this.valorantService.getStoreItems();

    await this.storeItemModel.deleteMany({ userId }).exec();

    for (const item of storeItems) {
      await this.storeItemModel.create({
        userId,
        itemUuid: item.uuid,
        name: item.name,
        type: item.type,
        price: item.price,
        imageUrl: item.imageUrl,
      });
    }
  }

  async addFavoriteSkin(userId: string, skinName: string): Promise<void> {
    const existingFavorite = await this.favoriteSkinModel
      .findOne({ userId, name: skinName })
      .exec();

    if (existingFavorite) return;

    const skin = await this.valorantService.getSkinByName(skinName);
    if (!skin) return;

    await this.favoriteSkinModel.create({
      userId,
      name: skinName,
      type: 'Weapon',
    });
  }

  async removeFavoriteSkin(userId: string, skinName: string): Promise<void> {
    await this.favoriteSkinModel.deleteOne({ userId, name: skinName }).exec();
  }

  async getFavoriteSkins(userId: string): Promise<FavoriteSkin[]> {
    return await this.favoriteSkinModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async checkFavoriteSkinsInStore(userId: string): Promise<StoreItem[]> {
    const favorites = await this.getFavoriteSkins(userId);
    const storeItems = await this.getUserStore(userId);

    return storeItems.filter((item) =>
      favorites.some((favorite) =>
        favorite.name.toLowerCase().includes(item.name.toLowerCase()),
      ),
    );
  }
}
