import mongoose, { Schema, Document } from 'mongoose';

export interface IClothingItem extends Document {
  name: string;
  type: string;
  color: string;
  occasion: string;
  image: string;
  status: 'clean' | 'laundry';
  lastWorn?: Date;
  createdAt: Date;
}

const ClothingItemSchema: Schema = new Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  color: { type: String, required: true },
  occasion: { type: String, required: true },
  image: { type: String, required: true },
  status: { type: String, enum: ['clean', 'laundry'], default: 'clean' },
  lastWorn: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.ClothingItem || mongoose.model<IClothingItem>('ClothingItem', ClothingItemSchema);
