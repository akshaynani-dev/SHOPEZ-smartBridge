const { z } = require('zod');

const tradeSchema = z.object({
    body: z.object({
        stockId: z.string().min(1),
        quantity: z.number().int().positive(),
    }),
    params: z.object({}).optional(),
    query: z.object({}).optional(),
});

module.exports = { tradeSchema };
