const express = require('express');
const app = express();
const tarefasRouter = require('./routes/tarefas');

app.use(function(req, res, next) {
    let agora = new Date().toLocaleTimeString('pt-BR');
    console.log(`[${agora}] ${req.method} ${req.url}`);
    next();
});

app.use(express.json());

app.use('/tarefas', tarefasRouter);

app.get('/', (req, res) => {
    res.send('Servidor funcionando!');
});

app.get('/sobre', (req, res) => {
    res.send('API de estudos — Christian');
});

app.get('/usuario', (req, res) => {
    res.json({
        nome: 'Christian',
        curso: 'Node.js',
        nivel: 'iniciante',
        sonho: 'Pleno'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});