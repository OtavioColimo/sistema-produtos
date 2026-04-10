const db = require('../config/database');

const CAMPOS_OBRIGATORIOS = ['nome', 'preco'];

function validar(body) {
  for (const campo of CAMPOS_OBRIGATORIOS) {
    if (body[campo] === undefined || body[campo] === null || body[campo] === '') {
      return `O campo '${campo}' é obrigatório`;
    }
  }
  if (isNaN(Number(body.preco)) || Number(body.preco) < 0) {
    return "O campo 'preco' deve ser um número não negativo";
  }
  if (body.quantidade !== undefined && (isNaN(Number(body.quantidade)) || Number(body.quantidade) < 0)) {
    return "O campo 'quantidade' deve ser um número inteiro não negativo";
  }
  return null;
}

// GET /api/produtos
function listar(req, res) {
  const produtos = db.prepare('SELECT * FROM produtos ORDER BY id ASC').all();
  res.json(produtos);
}

// GET /api/produtos/:id
function buscarPorId(req, res) {
  const produto = db.prepare('SELECT * FROM produtos WHERE id = ?').get(req.params.id);
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }
  res.json(produto);
}

// POST /api/produtos
function criar(req, res) {
  const erro = validar(req.body);
  if (erro) return res.status(400).json({ erro });

  const { nome, descricao = null, preco, quantidade = 0, categoria = null } = req.body;

  const stmt = db.prepare(`
    INSERT INTO produtos (nome, descricao, preco, quantidade, categoria)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(nome, descricao, Number(preco), Number(quantidade), categoria);
  const novoProduto = db.prepare('SELECT * FROM produtos WHERE id = ?').get(result.lastInsertRowid);

  res.status(201).json(novoProduto);
}

// PUT /api/produtos/:id
function atualizar(req, res) {
  const produto = db.prepare('SELECT * FROM produtos WHERE id = ?').get(req.params.id);
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }

  const erro = validar(req.body);
  if (erro) return res.status(400).json({ erro });

  const { nome, descricao = null, preco, quantidade = 0, categoria = null } = req.body;

  db.prepare(`
    UPDATE produtos
    SET nome = ?, descricao = ?, preco = ?, quantidade = ?, categoria = ?
    WHERE id = ?
  `).run(nome, descricao, Number(preco), Number(quantidade), categoria, req.params.id);

  const atualizado = db.prepare('SELECT * FROM produtos WHERE id = ?').get(req.params.id);
  res.json(atualizado);
}

// DELETE /api/produtos/:id
function deletar(req, res) {
  const produto = db.prepare('SELECT * FROM produtos WHERE id = ?').get(req.params.id);
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }

  db.prepare('DELETE FROM produtos WHERE id = ?').run(req.params.id);
  res.status(204).send();
}

module.exports = { listar, buscarPorId, criar, atualizar, deletar };
