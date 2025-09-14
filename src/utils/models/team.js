import mongoose, { Schema, model, Types } from 'mongoose';

const TeamSchema = new Schema({
    name: { type: String, required: true },
    members: [{ type: Types.ObjectId, ref: 'User' }],
    createdAt: { type: Date, default: Date.now }
  });
  
  export default mongoose.models.Team || model('Team', TeamSchema);
  