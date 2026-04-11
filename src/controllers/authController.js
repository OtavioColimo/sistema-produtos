const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const JWT_EXPIRES = '8h';

// POST /api/auth/register
function register(req, res) {
  const { nome, email, senha, role } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Os campos nome, email e senha são obrigatórios' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  if (senha.length < 6) {
    return res.status(400).json({ erro: 'A senha deve ter no mínimo 6 caracteres' });
  }

  const roleValido = role === 'admin' ? 'admin' : 'user';

  const existe = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email);
  if (existe) {
    return res.status(409).json({ erro: 'E-mail já cadastrado' });
  }

  const senha_hash = bcrypt.hashSync(senha, 10);
  const result = db.prepare(
    'INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, ?)'
  ).run(nome, email, senha_hash, roleValido);

  const usuario = db.prepare('SELECT id, nome, email, role, criado_em FROM usuarios WHERE id = ?').get(result.lastInsertRowid);
  const token = jwt.sign({ id: usuario.id, role: usuario.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

  res.status(201).json({ token, usuario });
}

// POST /api/auth/login
function login(req, res) {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ erro: 'E-mail e senha são obrigatórios' });
  }

  const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);
  if (!usuario || !bcrypt.compareSync(senha, usuario.senha_hash)) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const token = jwt.sign({ id: usuario.id, role: usuario.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

  res.json({
    token,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, role: usuario.role }
  });
}

module.exports = { register, login };
