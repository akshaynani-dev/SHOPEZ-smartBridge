require('./setup');
const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

describe('Admin access control', () => {
    it('blocks non-admin and allows admin', async () => {
        await request(app).post('/api/auth/register').send({
            name: 'Normal',
            email: 'normal@example.com',
            password: 'Password123',
        });
        const userLogin = await request(app).post('/api/auth/login').send({
            email: 'normal@example.com',
            password: 'Password123',
        });

        const blocked = await request(app)
            .get('/api/admin/dashboard')
            .set('Authorization', `Bearer ${userLogin.body.data.token}`);
        expect(blocked.status).toBe(403);

        await request(app).post('/api/auth/register').send({
            name: 'Admin',
            email: 'adminx@example.com',
            password: 'Password123',
        });
        await User.findOneAndUpdate({ email: 'adminx@example.com' }, { role: 'ADMIN' });
        const adminLogin = await request(app).post('/api/auth/login').send({
            email: 'adminx@example.com',
            password: 'Password123',
        });

        const allowed = await request(app)
            .get('/api/admin/dashboard')
            .set('Authorization', `Bearer ${adminLogin.body.data.token}`);
        expect(allowed.status).toBe(200);
    });
});
