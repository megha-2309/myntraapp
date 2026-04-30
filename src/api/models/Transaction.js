import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  transactionId: { type: String, unique: true, required: true },
  type: { type: String, enum: ['credit', 'debit', 'refund'], required: true },
  category: { type: String, enum: ['package_purchase', 'order_payment', 'wallet_topup', 'payout', 'refund', 'commission'], required: true },
  amount: { type: Number, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: String,
  packageId: mongoose.Schema.Types.ObjectId,
  packageName: String,
  status: { type: String, enum: ['completed', 'pending', 'failed'], default: 'pending' },
  method: { type: String, enum: ['upi', 'card', 'netbanking', 'wallet', 'bank_transfer', 'cod'], required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Transaction', transactionSchema);
