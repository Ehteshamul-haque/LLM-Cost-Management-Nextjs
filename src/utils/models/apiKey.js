const APIKeySchema = new Schema({
    providerId: { type: Types.ObjectId, ref: 'Provider', required: true },
    projectId: { type: Types.ObjectId, ref: 'Project', required: true },
    createdBy: { type: Types.ObjectId, ref: 'User', required: true },
    maskedKey: { type: String, required: true }, 
    createdAt: { type: Date, default: Date.now }
  });
  
  export default model('APIKey', APIKeySchema);
  