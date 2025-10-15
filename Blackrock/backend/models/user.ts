import { Schema, model } from 'mongoose';

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    walletBalance: {
        type: Number,
        default: 0
    },
    totalPnL: {
        type: Number,
        default: 0
    },
    todayPnL: {
        type: Number,
        default: 0
    },
    accountStatus: {
        type: String,
        enum: ['active', 'inactive', 'pending'],
        default: 'pending'
    },
    tradingEnabled: {
        type: Boolean,
        default: false
    },
    depositAddresses: {
        USDT: String,
        BTC: String,
        ETH: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = model('User', userSchema);

export default User;