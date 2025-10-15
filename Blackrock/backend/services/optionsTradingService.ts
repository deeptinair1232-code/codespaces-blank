import { Trade } from '../models/trade';
import { User } from '../models/user';
import { PnL } from '../models/pnl';

export class OptionsTradingService {
    private trades: Trade[] = [];
    private userPnL: Map<string, PnL> = new Map();

    constructor() {}

    public async executeTrade(userId: string, tradeParams: any): Promise<Trade> {
        const user = await User.findById(userId);
        if (!user || !user.isActive) {
            throw new Error('User account is not active for trading.');
        }

        const trade = new Trade(tradeParams);
        this.trades.push(trade);
        await trade.save();

        this.updatePnL(userId, trade);
        return trade;
    }

    private updatePnL(userId: string, trade: Trade): void {
        const currentPnL = this.userPnL.get(userId) || new PnL();
        currentPnL.update(trade);
        this.userPnL.set(userId, currentPnL);
    }

    public getUserPnL(userId: string): PnL | undefined {
        return this.userPnL.get(userId);
    }

    public getAllTrades(): Trade[] {
        return this.trades;
    }
}