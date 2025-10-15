export interface Trade {
    id: string;
    userId: string;
    amount: number;
    status: 'pending' | 'completed' | 'failed';
    createdAt: Date;
    updatedAt: Date;
}

export class TradeModel {
    private trades: Trade[] = [];

    createTrade(trade: Trade): Trade {
        this.trades.push(trade);
        return trade;
    }

    getTrade(id: string): Trade | undefined {
        return this.trades.find(trade => trade.id === id);
    }

    updateTrade(id: string, updatedTrade: Partial<Trade>): Trade | undefined {
        const tradeIndex = this.trades.findIndex(trade => trade.id === id);
        if (tradeIndex !== -1) {
            this.trades[tradeIndex] = { ...this.trades[tradeIndex], ...updatedTrade };
            return this.trades[tradeIndex];
        }
        return undefined;
    }

    getAllTrades(): Trade[] {
        return this.trades;
    }
}