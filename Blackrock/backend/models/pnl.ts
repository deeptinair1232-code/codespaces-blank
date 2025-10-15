import { Schema, model } from 'mongoose';

const pnlSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    date: {
        type: Date,
        default: Date.now
    },
    profitLoss: {
        type: Number,
        required: true
    },
    totalPnL: {
        type: Number,
        required: true
    }
});

const PnL = model('PnL', pnlSchema);

export default PnL;