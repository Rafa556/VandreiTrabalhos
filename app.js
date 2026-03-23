const express = require('express');
const app = express();
const path = require('path');

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.get('/sobre', (req, res) => {
    res.sendFile(path.join(__dirname, 'sobre.html'));
});

app.get('/pedido', (req, res) => {
    res.sendFile(path.join(__dirname, 'pedido.html'));
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});