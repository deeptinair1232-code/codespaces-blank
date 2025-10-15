import { Request, Response } from 'express';

export const handleError = (res: Response, message: string, statusCode: number) => {
    res.status(statusCode).json({ error: message });
};

export const validateRequestBody = (req: Request, requiredFields: string[]) => {
    for (const field of requiredFields) {
        if (!req.body[field]) {
            return false;
        }
    }
    return true;
};

export const formatCurrency = (amount: number): string => {
    return amount.toFixed(2);
};

export const generateUniqueId = (): string => {
    return 'id-' + Math.random().toString(36).substr(2, 16);
};