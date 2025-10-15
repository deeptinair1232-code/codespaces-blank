import { Injectable } from 'nestjs/common';
import { User } from '../models/user';
import { Deposit } from '../models/deposit';
import { Wallet } from '../models/wallet';

@Injectable()
export class WalletService {
    private wallets: Map<string, Wallet> = new Map();

    constructor() {}

    createWallet(userId: string): Wallet {
        const wallet = new Wallet(userId);
        this.wallets.set(userId, wallet);
        return wallet;
    }

    getWallet(userId: string): Wallet | null {
        return this.wallets.get(userId) || null;
    }

    deposit(userId: string, amount: number): boolean {
        const wallet = this.getWallet(userId);
        if (wallet) {
            wallet.balance += amount;
            // Log deposit request for admin approval
            const depositRequest = new Deposit(userId, amount);
            // Save depositRequest to database (not implemented here)
            return true;
        }
        return false;
    }

    withdraw(userId: string, amount: number): boolean {
        const wallet = this.getWallet(userId);
        if (wallet && wallet.balance >= amount) {
            wallet.balance -= amount;
            // Log withdrawal request for admin approval
            // Save withdrawalRequest to database (not implemented here)
            return true;
        }
        return false;
    }

    getBalance(userId: string): number {
        const wallet = this.getWallet(userId);
        return wallet ? wallet.balance : 0;
    }
}