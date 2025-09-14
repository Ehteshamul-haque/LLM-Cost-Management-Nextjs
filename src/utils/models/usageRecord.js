import mongoose, { Schema, model, Types } from 'mongoose';

const UsageRecordSchema = new Schema({
    timestamp: { type: Date, required: true },
    providerId: { type: Types.ObjectId, ref: 'Provider', required: true },
    projectId: { type: Types.ObjectId, ref: 'Project', required: true },
    userId: { type: Types.ObjectId, ref: 'User' },
    model: String,
    promptTokens: { type: Number, default: 0 },
    completionTokens: { type: Number, default: 0 },
    tokens: { type: Number, default: 0 },
    costUSD: { type: Number, required: true },
    requestType: { type: String }, 
    requestId: { type: String } 
  });
  
  export default mongoose.models.UsageRecord || model('UsageRecord', UsageRecordSchema);
  