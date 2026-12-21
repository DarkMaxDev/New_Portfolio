import mongoose, { Schema, models } from 'mongoose';

const ProjectSchema = new Schema(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    title: { type: String, required: true },
    version: { type: String, default: 'v1.0.0' },
    status: {
      type: String,
      enum: ['DESTACADO', 'EN DESARROLLO', 'COMPLETADO'],
      default: 'COMPLETADO',
    },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    bannerUrl: { type: String, required: true },
    techStack: [{ type: String }],
    demoUrl: { type: String, default: '' },
    repoUrl: { type: String, default: '' },
    changelogs: [
      {
        version: String,
        date: String,
        note: String,
      },
    ],
  },
  { timestamps: true }
);

export const Project = models.Project || mongoose.model('Project', ProjectSchema);
