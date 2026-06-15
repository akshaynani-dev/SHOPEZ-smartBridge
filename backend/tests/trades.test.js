require('./setup');
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

const createAdminToken = async () => {
    await request(app).post('/api/auth/register').send({
        name: 'Admin',
        email: 'admintrade@example.com',
        password: 'Password123',
    });
    await User.findOneAndUpdate({ email: 'admintrade@example.com' }, { role: 'ADMIN' });
    const login = await request(app).post('/api/auth/login').send({ email: 'admintrade@example.com', password: 'Password123' });
    return login.body.data.token;
};

describe('Trading APIs', () => {
    it('buys and sells a stock', async () => {
        const adminToken = await createAdminToken();

        const createdStock = await request(app)
            .post('/api/stocks')
            .set('Authorization', `Bearer ${adminToken}`)
            .send({ symbol: 'AMZN', companyName: 'Amazon', currentPrice: 100 });

        await request(app).post('/api/auth/register').send({
            name: 'Trader',
            email: 'trader@example.com',
            password: 'Password123',
        });

        const login = await request(app).post('/api/auth/login').send({
            email: 'trader@example.com',
            password: 'Password123',
        });
        const token = login.body.data.token;

        const stockId = createdStock.body.data.stock._id;

        const buy = await request(app)
            .post('/api/trades/buy')
            .set('Authorization', `Bearer ${token}`)
            .send({ stockId, quantity: 10 });

        if (buy.status !== 200) {
            console.log('Buy error:', buy.body);
        }
        expect(buy.status).toBe(200); const sell = await request(app)
            .post('/api/trades/sell')
            .set('Authorization', `Bearer ${token}`)
            .send({ stockId, quantity: 5 });

        expect(sell.status).toBe(200);
    });
});
