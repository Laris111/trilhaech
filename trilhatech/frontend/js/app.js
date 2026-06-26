const form = document.getElementById('projetoForm');
const listaProjetos = document.getElementById('listaProjetos');

// Função para renderizar os projetos na tela
async function renderizarProjetos() {
    // Busca os projetos usando a função que está no api.js
    const projetos = await buscarProjetosDaAPI();
    
    // Limpa a lista visual para não duplicar itens antigos
    listaProjetos.innerHTML = ''; 

    // Cria o visual de cada projeto retornado pelo banco
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.classList.add('projeto-card');
        card.innerHTML = `
            <h3>${projeto.nome}</h3>
            <p>${projeto.descricao}</p>
        `;
        listaProjetos.appendChild(card);
    });
}

// Escuta o evento de clique/envio do formulário
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Evita que a página recarregue e suma com os dados

    // Pega o que o usuário digitou nas caixas de texto
    const nomeDigitado = document.getElementById('nome').value;
    const descricaoDigitada = document.getElementById('descricao').value;

    // Chama a função do api.js para enviar pro servidor
    const salvoComSucesso = await salvarProjetoNaAPI(nomeDigitado, descricaoDigitada);

    if (salvoComSucesso) {
        form.reset();             // Limpa o formulário para o próximo cadastro
        await renderizarProjetos(); // Atualiza a lista na tela imediatamente
    } else {
        alert("Ocorreu um erro ao tentar salvar o projeto no servidor.");
    }
});

// Executa automaticamente assim que a página abre para listar o que já está salvo
renderizarProjetos();