const db = require('./database');

// Busca todos os projetos salvos no arquivo do banco
function buscarTodos() {
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM projetos", [], (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

// Insere um novo projeto e retorna o projeto criado com o seu ID gerado
function salvar(novoProjeto) {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO projetos (nome, descricao) VALUES (?, ?)";
        const params = [novoProjeto.nome, novoProjeto.descricao];

        db.run(sql, params, function (err) {
            if (err) {
                reject(err);
            } else {
                // 'this.lastID' contém o ID que o banco acabou de gerar para esse item
                resolve({ id: this.lastID, ...novoProjeto });
            }
        });
    });
}

module.exports = {
    buscarTodos,
    salvar
};