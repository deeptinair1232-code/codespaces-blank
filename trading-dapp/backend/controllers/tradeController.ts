export class TradeController {
    private trades: any[] = []; // This will hold trade data temporarily

    createTrade(userId: string, amount: number): any {
        const newTrade = {
            id: this.trades.length + 1,
            userId,
            amount,
            status: 'open'
        };
        this.trades.push(newTrade);
        return newTrade;
    }

    getTrade(tradeId: number): any {
        return this.trades.find(trade => trade.id === tradeId);
    }

    updateTrade(tradeId: number, updates: any): any {
        const tradeIndex = this.trades.findIndex(trade => trade.id === tradeId);
        if (tradeIndex !== -1) {
            this.trades[tradeIndex] = { ...this.trades[tradeIndex], ...updates };
            return this.trades[tradeIndex];
        }
        return null;
    }
}