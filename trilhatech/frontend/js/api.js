const API_URL = 'http://localhost:3000/projetos';

// Função para buscar projetos do backend
async function buscarProjetosDaAPI() {
    try {
        const resposta = await fetch(API_URL);
        return await resposta.json();
    } catch (erro) {
        console.error("Erro ao buscar projetos:", erro);
        return [];
    }
}

// Função para enviar um novo projeto para o backend
async function salvarProjetoNaAPI(nome, descricao) {
    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, descricao })
        });
        return resposta.ok;
    } catch (erro) {
        console.error("Erro ao salvar projeto:", erro);
        return false;
    }
}