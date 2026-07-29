const request = require('supertest');
const app = require('../src/app');
const db = require('../src/config/db');

describe('Wallet & Auth System Integration Tests', () => {
  let userToken;
  let userEmail = `testuser_${Date.now()}@example.com`;
  let recipientEmail = `recipient_${Date.now()}@email.com`;
  const password = 'Password123!';

  afterAll(async () => {
    await db('transactions').del();
    await db('users').del();
    await db.destroy();
  });

  describe('Auth Routes', () => {
    it('should register main user successfully', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: userEmail, password });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('message', 'User registered successfully');
    });

    it('should register a recipient user for transfers', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ email: recipientEmail, password });

      expect(res.statusCode).toEqual(201);
    });

    it('should log in and return a JWT token', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: userEmail, password });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('token');
      userToken = res.body.token;
    });
  });

  describe('Wallet Operations', () => {
    it('should reject unauthenticated requests', async () => {
      const res = await request(app)
        .post('/api/v1/wallet/fund')
        .send({ amount: 10000 });

      expect(res.statusCode).toEqual(401);
      expect(res.body).toHaveProperty('message');
    });

    it('should fund account with 10000', async () => {
      const res = await request(app)
        .post('/api/v1/wallet/fund')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ amount: 10000 });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.balance).toEqual('10000.00');
    });

    it('should transfer 2000 to recipient', async () => {
      const res = await request(app)
        .post('/api/v1/wallet/transfer')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          recipientEmail: recipientEmail,
          amount: 2000,
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('message', 'Transfer successful');
    });

    it('should withdraw 1000 from account', async () => {
      const res = await request(app)
        .post('/api/v1/wallet/withdraw')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ amount: 1000 });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.balance).toEqual('7000.00');
    });

    it('should reject withdrawal exceeding current balance', async () => {
      const res = await request(app)
        .post('/api/v1/wallet/withdraw')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ amount: 50000 });

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('message', 'Insufficient funds');
    });
  });
});