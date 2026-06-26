const express = require('express');
const router = express.Router();
const projetoRepository = require('../db/projetoRepository');

// GET: Listar
router.get('/', async (req, res) => {
    try {
        const lista = await projetoRepository.buscarTodos();
        res.json(lista);
    } catch (erro) {
        console.error("Erro no GET:", erro);
        res.status(500).json({ erro: "Erro ao buscar do banco." });
    }
});

// POST: Salvar
router.post('/', async (req, res) => {
    const { nome, descricao } = req.body;
    
    // Log para você ver no terminal do VS Code o que está chegando do frontend
    console.log("Dados recebidos no backend:", req.body);

    if (!nome || !descricao) {
        return res.status(400).json({ erro: "Nome e descrição são obrigatórios." });
    }

    try {
        const projetoSalvo = await projetoRepository.salvar({ nome, descricao });
        res.status(201).json(projetoSalvo);
    } catch (erro) {
        console.error("Erro no POST:", erro);
        res.status(500).json({ erro: "Erro ao salvar no banco." });
    }
});

module.exports = router;