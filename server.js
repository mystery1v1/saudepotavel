const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// Configuração do CORS
app.use(cors({
  origin: 'http://127.0.0.1:5500', // Permitir solicitações do seu frontend
  credentials: true
}));

app.use(express.json());

// Suas rotas da API virão aqui
app.use('/api/auth', require('./saude potavel/server/src/routes/authRoutes')); 

app.listen(port, () => {
  console.log(`Servidor rodando em http://127.0.0.1:${port}`);
});
