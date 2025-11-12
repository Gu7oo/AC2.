const express = require('express');
const app = express();
app.use(express.json());
const professorRoutes = require('./routes/professorRoutes');
app.use('/professores', professorRoutes);
app.get('/', (req, res) => {
  res.send('API de Professores rodando corretamente 🚀');
});
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta: ${PORT}`));
