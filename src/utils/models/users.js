import mongoose, { Schema, model, Types } from 'mongoose';

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'manager', 'engineer', 'viewer'], default: 'viewer' },
  teamId: { type: Types.ObjectId, ref: 'Team' },
  isSuperAdmin: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

let User = mongoose?.models?.User || mongoose.model("User", UserSchema);

export default User;