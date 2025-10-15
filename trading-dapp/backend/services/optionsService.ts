import { Option } from '../models/option';

export class OptionsService {
    private options: Option[] = [];

    public createOption(tradeId: string, optionType: string): Option {
        const newOption: Option = {
            id: this.generateId(),
            tradeId,
            optionType,
        };
        this.options.push(newOption);
        return newOption;
    }

    public getOptionsByTradeId(tradeId: string): Option[] {
        return this.options.filter(option => option.tradeId === tradeId);
    }

    public updateOption(optionId: string, optionType: string): Option | null {
        const optionIndex = this.options.findIndex(option => option.id === optionId);
        if (optionIndex !== -1) {
            this.options[optionIndex].optionType = optionType;
            return this.options[optionIndex];
        }
        return null;
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}