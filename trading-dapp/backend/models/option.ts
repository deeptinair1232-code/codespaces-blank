export interface Option {
    id: string;
    tradeId: string;
    optionType: string; // e.g., "call" or "put"
    strikePrice: number;
    expirationDate: Date;
    premium: number;
    status: string; // e.g., "active", "exercised", "expired"
}