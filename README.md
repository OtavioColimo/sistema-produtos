# Sistema de Produtos

API RESTful para gerenciamento de produtos, desenvolvida como projeto acadêmico utilizando Node.js e SQLite.

## Tecnologias

- **Node.js v22+** — ambiente de execução JavaScript
- **Express** — framework web para Node.js
- **node:sqlite** — módulo SQLite embutido no Node.js (sem dependências nativas externas)
- **dotenv** — gerenciamento de variáveis de ambiente

## Estrutura do Projeto

```
sistema-produtos/
├── src/
│   ├── config/
│   │   └── database.js        # Configuração e conexão com o banco
│   ├── controllers/
│   │   └── produtoController.js  # Lógica de negócio dos produtos
│   ├── routes/
│   │   └── produtoRoutes.js   # Definição das rotas
│   └── db/
│       └── migrate.js         # Criação das tabelas
├── server.js                  # Ponto de entrada da aplicação
├── .env.example               # Exemplo de variáveis de ambiente
├── .gitignore
└── package.json
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) v22 ou superior (o módulo `node:sqlite` é embutido)
- npm v9 ou superior

## Instalação

```bash
# Clone o repositório
git clone https://github.com/OtavioColimo/sistema-produtos.git
cd sistema-produtos

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

## Executando a aplicação

```bash
# Modo desenvolvimento (com auto-reload)
npm run dev

# Modo produção
npm start
```

A API estará disponível em `http://localhost:3000`.

## Endpoints

Base URL: `/api/produtos`

| Método | Rota                 | Descrição                        |
|--------|----------------------|----------------------------------|
| GET    | `/api/produtos`      | Lista todos os produtos          |
| GET    | `/api/produtos/:id`  | Retorna um produto pelo ID       |
| POST   | `/api/produtos`      | Cadastra um novo produto         |
| PUT    | `/api/produtos/:id`  | Atualiza um produto existente    |
| DELETE | `/api/produtos/:id`  | Remove um produto                |

### Modelo de Produto

```json
{
  "id": 1,
  "nome": "Caderno",
  "descricao": "Caderno universitário 200 folhas",
  "preco": 25.90,
  "quantidade": 50,
  "categoria": "Papelaria",
  "criado_em": "2026-04-10T12:00:00.000Z"
}
```

### Exemplos de Requisições

**Listar todos os produtos**
```http
GET /api/produtos
```

**Buscar produto por ID**
```http
GET /api/produtos/1
```

**Criar produto**
```http
POST /api/produtos
Content-Type: application/json

{
  "nome": "Caneta Azul",
  "descricao": "Caneta esferográfica azul",
  "preco": 2.50,
  "quantidade": 100,
  "categoria": "Papelaria"
}
```

**Atualizar produto**
```http
PUT /api/produtos/1
Content-Type: application/json

{
  "nome": "Caneta Azul",
  "descricao": "Caneta esferográfica azul BIC",
  "preco": 2.75,
  "quantidade": 80,
  "categoria": "Papelaria"
}
```

**Deletar produto**
```http
DELETE /api/produtos/1
```

### Respostas de Erro

```json
{ "erro": "Produto não encontrado" }
```

```json
{ "erro": "O campo 'nome' é obrigatório" }
```

## Variáveis de Ambiente

| Variável | Padrão       | Descrição                      |
|----------|--------------|--------------------------------|
| `PORT`   | `3000`       | Porta em que a API será servida |
| `DB_PATH`| `./data.db`  | Caminho do arquivo do banco SQLite |

## Licença

Projeto acadêmico — uso livre para fins educacionais.
