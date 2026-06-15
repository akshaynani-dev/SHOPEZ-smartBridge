require('./setup');
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

const createAdminToken = async () => {
    await request(app).post('/api/auth/register').send({
        name: 'Admin',
        email: 'admin1@example.com',
        password: 'Password123',
    });
    await User.findOneAndUpdate({ email: 'admin1@example.com' }, { role: 'ADMIN' });
    const login = await request(app).post('/api/auth/login').send({ email: 'admin1@example.com', password: 'Password123' });
    return login.body.data.token;
};

describe('Stock APIs', () => {
    it('allows admin to create and list stocks', async () => {
        const token = await createAdminToken();

        const create = await request(app)
            .post('/api/stocks')
            .set('Authorization', `Bearer ${token}`)
            .send({ symbol: 'NFLX', companyName: 'Netflix', currentPrice: 600 });

        expect(create.status).toBe(201);

        const list = await request(app).get('/api/stocks');
        expect(list.status).toBe(200);
        expect(list.body.data.items.length).toBe(1);
    });
});
