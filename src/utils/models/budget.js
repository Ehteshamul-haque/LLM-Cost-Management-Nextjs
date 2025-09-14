import mongoose, { Schema, model, Types } from 'mongoose';

const BudgetSchema = new Schema({
    projectId: { type: Types.ObjectId, ref: 'Project', required: true },
    providerId: { type: Types.ObjectId, ref: 'Provider' },
    amountUSD: { type: Number, required: true },
    period: { type: String, enum: ['daily', 'monthly', 'yearly'], default: 'monthly' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    alerts: [
      {
        threshold: { type: Number, required: true }, // e.g., 0.5 for 50%
        triggered: { type: Boolean, default: false },
        notify: { type: Boolean, default: true }
      }
    ],
    createdAt: { type: Date, default: Date.now }
  });

  export default mongoose.models.Budget || model('Budget', BudgetSchema);
  