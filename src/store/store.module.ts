import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StoreService } from './store.service';
import { StoreItem, StoreItemSchema } from './store-item.schema';
import { FavoriteSkin, FavoriteSkinSchema } from './favorite-skin.schema';
import { UserModule } from '../user/user.module';
import { ValorantModule } from '../valorant/valorant.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: StoreItem.name, schema: StoreItemSchema },
      { name: FavoriteSkin.name, schema: FavoriteSkinSchema },
    ]),
    ValorantModule,
    UserModule,
  ],
  providers: [StoreService],
  exports: [StoreService],
})
export class StoreModule {}
