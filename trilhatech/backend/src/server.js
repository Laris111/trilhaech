const express = require('express');
const cors = require('cors');
const rotasProjetos = require('./routes/projetos');

const app = express();
const PORT = 3000;

// 1. Ativa o CORS para o navegador permitir a conexão
app.use(cors());

// 2. Faz o Express entender JSON enviado pelo frontend
app.use(express.json());

// 3. Configura a rota
app.use('/projetos', rotasProjetos);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});