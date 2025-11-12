// controllers/professorController.js

let professores = [
  { id: "1", nome: "Prof. Carlos", idade: 40, departamento: "Matemática" },
  { id: "2", nome: "Prof. Ana", idade: 35, departamento: "História" }
];

// Listar todos os professores
function listarProfessores(req, res) {
  res.json(professores);
}

// Buscar um professor por ID
function buscarProfessor(req, res) {
  const { id } = req.params;
  const professor = professores.find(p => p.id === id);
  if (!professor) return res.status(404).send("Professor não encontrado");
  res.json(professor);
}

// Criar um novo professor
function criarProfessor(req, res) {
  const { nome, idade, departamento } = req.body;
  if (!nome || !idade || !departamento)
    return res.status(400).send("Dados incompletos");
  
  const novo = {
    id: String(professores.length + 1),
    nome,
    idade,
    departamento
  };

  professores.push(novo);
  res.status(201).json(novo);
}

// Atualizar um professor existente
function atualizarProfessor(req, res) {
  const { id } = req.params;
  const { nome, idade, departamento } = req.body;
  const professor = professores.find(p => p.id === id);
  if (!professor) return res.status(404).send("Professor não encontrado");

  if (nome) professor.nome = nome;
  if (idade) professor.idade = idade;
  if (departamento) professor.departamento = departamento;

  res.json(professor);
}

// Deletar um professor
function deletarProfessor(req, res) {
  const { id } = req.params;
  const index = professores.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).send("Professor não encontrado");

  professores.splice(index, 1);
  res.send("Professor removido com sucesso!");
}

module.exports = {
  listarProfessores,
  buscarProfessor,
  criarProfessor,
  atualizarProfessor,
  deletarProfessor
};

