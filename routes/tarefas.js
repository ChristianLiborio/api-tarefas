const express = require('express');
const router = express.Router();
const db = require('../database');



router.post('/', (req, res) => {
    const {titulo, concluida} = req.body;
    const resultado = db
    .prepare('INSERT INTO tarefas (titulo, concluida) VALUES (?, ?)')
    .run(titulo, concluida);

    res.status(201).json({
    id: resultado.lastInsertRowid,
    titulo,
    concluida
});
});


router.get('/', (req, res) => {
    const tarefas = db
    .prepare('SELECT * FROM tarefas')
    .all();
    res.json(tarefas);
});




router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const tarefas = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(id);
    if (!tarefas) {
        return res.status(404).json({ erro: 'tarefa não encontrada' });
    }
    res.json(tarefas);
});



router.put('/:id', (req, res) =>{
    const id = Number(req.params.id);
    const tarefa = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(id);
    if (!tarefa) {
        return res.status(404).json({ erro: 'tarefa não encontrada' });
    }
        const { titulo, concluida } = req.body;
        const resultado = db
         .prepare('UPDATE tarefas SET titulo = ?, concluida = ? WHERE id = ?')
         .run(titulo, concluida, id);

        res.json({
        mensagem: 'tarefa atualizada',
        titulo: resultado
    });
})



router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const tarefas = db
    .prepare('SELECT * FROM tarefas WHERE id = ?')
    .get(id);

    if (!tarefas) {
        return res.status(404).json({ erro: 'tarefa não encontrada' });
    }

    db.prepare('DELETE FROM tarefas WHERE id = ?').run(id);
    res.json({ mensagem: 'tarefa removida com sucesso' });
});

module.exports = router;