import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true },
  },
  { timestamps: true } // optional but helpful for tracking createdAt/updatedAt
);

// Prevent model overwrite during hot reloads in Next.js
export default mongoose.models.User || mongoose.model('User', UserSchema);
