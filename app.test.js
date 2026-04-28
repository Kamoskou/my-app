const request = require('supertest');
const app = require('./app');

describe('Тестирование API', () => {
    
    test('GET / - должен вернуть приветствие', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Hello World!');
        expect(response.body.status).toBe('ok');
    });

    test('GET /about - должен вернуть информацию о приложении', async () => {
        const response = await request(app).get('/about');
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('About us');
        expect(response.body.version).toBe('1.0.0');
    });

    test('POST /submit - должен принять данные', async () => {
        const testData = { name: 'Test', value: 123 };
        const response = await request(app)
            .post('/submit')
            .send(testData);
        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Data received');
        expect(response.body.data).toEqual(testData);
    });

    test('GET /notfound - должен вернуть 404', async () => {
        const response = await request(app).get('/notfound');
        expect(response.statusCode).toBe(404);
    });
});
