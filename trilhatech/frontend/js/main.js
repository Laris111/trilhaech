const API_URL = 'http://localhost:3000/projetos';

const form = document.getElementById('projetoForm');
const listaProjetos = document.getElementById('listaProjetos');

// 1. Função para buscar projetos do backend e mostrar na tela
async function carregarProjetos() {
    try {
        const resposta = await fetch(API_URL);
        const projetos = await resposta.json();
        
        listaProjetos.innerHTML = ''; // Limpa a lista antes de renderizar

        projetos.forEach(projeto => {
            const card = document.createElement('div');
            card.classList.add('projeto-card');
            card.innerHTML = `
                <h3>${projeto.nome}</h3>
                <p>${projeto.descricao}</p>
            `;
            listaProjetos.appendChild(card);
        });
    } catch (erro) {
        console.error("Erro ao carregar projetos:", erro);
    }
}

// 2. Função para enviar um novo projeto ao backend
form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Impede a página de recarregar

    const nome = document.getElementById('nome').value;
    const descricao = document.getElementById('descricao').value;

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, descricao })
        });

        if (resposta.ok) {
            form.reset(); // Limpa os campos do formulário
            carregarProjetos(); // Recarrega a lista para mostrar o novo projeto
        }
    } catch (erro) {
        console.error("Erro ao salvar projeto:", erro);
    }
});

// Carrega os projetos assim que a página abre
carregarProjetos();