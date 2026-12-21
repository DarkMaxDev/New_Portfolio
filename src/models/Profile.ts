import mongoose, { Schema } from 'mongoose';

const ProfileSchema = new Schema(
  {
    avatarUrl: { type: String, default: '' },
    fullName: { type: String, required: true },
    roleTitle: { type: String, required: true },
    bio: { type: String, required: true },
    location: { type: String, default: '' },
    availability: { type: String, default: 'Disponible' },
    cvUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    email: { type: String, default: '' },
    education: [
      {
        institution: String,
        degree: String,
        period: String,
        status: String,
      },
    ],
    experience: [
      {
        role: String,
        company: String,
        period: String,
        activities: [String],
        skills: [String],
      },
    ],
    skills: [
      {
        category: String,
        items: [String],
      },
    ],
    profileBackgroundUrl: { type: String, default: '' },
  },
  { timestamps: true, strict: false }
);

if (mongoose.models.Profile) {
  delete mongoose.models.Profile;
}

export const Profile = mongoose.model('Profile', ProfileSchema);