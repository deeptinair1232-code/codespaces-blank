import { Schema, model } from 'mongoose';

const tradeSchema = new Schema({
    userId: {
        type: String,
        required: true,
    },
    pair: {
        type: String,
        required: true,
    },
    tradeType: {
        type: String,
        enum: ['long', 'short'],
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    duration: {
        type: Number,
        enum: [60, 120, 180, 360],
        required: true,
    },
    entryPrice: {
        type: Number,
        required: true,
    },
    exitPrice: {
        type: Number,
    },
    result: {
        type: String,
        enum: ['win', 'loss', 'pending'],
        default: 'pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Trade = model('Trade', tradeSchema);

export default Trade;