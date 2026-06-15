require('./setup');
const request = require('supertest');
const app = require('../app');

describe('Auth APIs', () => {
  it('registers and logs in user', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      name: 'Tester',
      email: 'tester@example.com',
      password: 'Password123',
    });

    expect(registerRes.status).toBe(201);
    expect(registerRes.body.success).toBe(true);

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'tester@example.com',
      password: 'Password123',
    });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.token).toBeTruthy();
  });
});
