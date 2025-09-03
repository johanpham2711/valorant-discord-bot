import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class StoreItem extends Document {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  itemUuid: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  price: number;

  @Prop()
  imageUrl?: string;
}

export const StoreItemSchema = SchemaFactory.createForClass(StoreItem);
