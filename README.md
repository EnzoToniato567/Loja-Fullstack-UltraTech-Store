# UltraTech Store

Loja fullstack simples para cadastrar, listar, editar e excluir produtos, categorias e marcas. O frontend usa HTML, CSS e JavaScript; a API usa Node.js, Express, Prisma e MySQL/MariaDB.

## Screenshot do frontend

![Home](./web/assets/screenshot.png)

## Pré-requisitos

- Node.js e npm
- MySQL ou MariaDB em execução

## Testar localmente

1. Crie o arquivo `api/.env` com a conexão do seu banco:

   ```env
   PORT=3000
   DATABASE_URL="mysql://root:@localhost:3306/ultratech"
   ```

2. No terminal, entre na pasta da API e prepare o banco:

   ```bash
   cd api
   npm install
   npx prisma db push
   npx prisma generate
   ```

3. Se quiser dados de exemplo, execute:

   ```bash
   npx prisma db seed
   ```

   **Atenção:** o seed apaga produtos, categorias e marcas existentes antes de inserir os exemplos.

4. Inicie a API e abra `web/index.html` no navegador:

   ```bash
   npm run dev
   ```

A API fica em `http://localhost:3000`. Para conferir, acesse `http://localhost:3000/produto/listar`.

