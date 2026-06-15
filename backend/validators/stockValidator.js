const { z } = require('zod');

const stockCreateSchema = z.object({
    body: z.object({
        symbol: z.string().min(1),
        companyName: z.string().min(2),
        currentPrice: z.number().positive(),
        marketCap: z.number().nonnegative().optional(),
        sector: z.string().optional(),
        volume: z.number().nonnegative().optional(),
        dayHigh: z.number().nonnegative().optional(),
        dayLow: z.number().nonnegative().optional(),
        previousClose: z.number().nonnegative().optional(),
        historicalData: z.array(z.object({
            date: z.string().or(z.date()),
            open: z.number(),
            high: z.number(),
            low: z.number(),
            close: z.number(),
            volume: z.number(),
        })).optional(),
    }),
    params: z.object({}).optional(),
    query: z.object({}).optional(),
});

const stockUpdateSchema = z.object({
    body: stockCreateSchema.shape.body.partial(),
    params: z.object({ id: z.string().min(1) }),
    query: z.object({}).optional(),
});

module.exports = { stockCreateSchema, stockUpdateSchema };
