const express = require('express');

const app = express();
app.use(express.json());

// Главная страница
app.get('/', (req, res) => {
    res.json({ message: 'Hello World!', status: 'ok' });
});

// Страница "О нас"
app.get('/about', (req, res) => {
    res.json({ message: 'About us', version: '1.0.0' });
});

// POST запрос
app.post('/submit', (req, res) => {
    const data = req.body;
    res.json({ message: 'Data received', data: data });
});

module.exports = app;
