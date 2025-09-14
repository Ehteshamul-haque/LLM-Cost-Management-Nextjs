const ProviderSchema = new Schema({
    name: { 
      type: String, 
      enum: ['openai', 'anthropic', 'google', 'perplexity'], 
      required: true 
    },
    metadata: { type: Schema.Types.Mixed },
    createdAt: { type: Date, default: Date.now }
  });
  
  export default model('Provider', ProviderSchema);
  