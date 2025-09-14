import mongoose, { Schema, model, Types } from 'mongoose';

const AlertSchema = new Schema({
    budgetId: { type: Types.ObjectId, ref: 'Budget', required: true },
    projectId: { type: Types.ObjectId, ref: 'Project', required: true },
    currentSpendUSD: { type: Number, required: true },
    thresholdPercent: { type: Number, required: true },
    notifiedChannels: { type: String, enum: ['slack', 'discord', 'email', 'pagerduty'] },
    webhookUri: { type: String },
    messageTemplate: { type: String },
  });

  export default mongoose.models.Alert || model('Alert', AlertSchema);
  