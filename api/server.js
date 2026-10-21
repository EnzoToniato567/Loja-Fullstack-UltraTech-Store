require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const categoriaRoutes = require("./src/routes/categorias.routes");
const produtoRoutes = require("./src/routes/produtos.routes");
const marcaRoutes = require("./src/routes/marcas.routes");

app.use("/categoria", categoriaRoutes);
app.use("/produto", produtoRoutes);
app.use("/marca", marcaRoutes)

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log(`Online em http://localhost:${porta}`);
});