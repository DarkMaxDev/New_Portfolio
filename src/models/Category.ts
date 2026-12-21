import mongoose, { Schema, models } from 'mongoose';

const CategorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    subtitle: { type: String, required: true },
    iconName: { type: String, default: 'Code2' },
    backgroundUrl: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Category = models.Category || mongoose.model('Category', CategorySchema);
