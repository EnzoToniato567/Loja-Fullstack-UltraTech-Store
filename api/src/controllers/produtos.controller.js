const prisma = require("../data/prisma");

const listar = async (req, res) => {
    try {
        const lista = await prisma.produto.findMany({
            include: {
                categoria: true,
                marca: true
            }
        });

        return res.status(200).json(lista);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao listar produtos" });
    }
};

const cadastrar = async (req, res) => {
    try {
        const produto = req.body;

        const item = await prisma.produto.create({
            data: produto
        });

        return res.status(201).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao cadastrar produto" });
    }
};

const buscar = async (req, res) => {
    try {
        const { id } = req.params;

        const item = await prisma.produto.findUnique({
            where: { id: Number(id) },
            include: {
                categoria: true,
                marca: true
            }
        });

        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao buscar produto" });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const dados = req.body;

        const item = await prisma.produto.update({
            where: { id: Number(id) },
            data: dados
        });

        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao atualizar produto" });
    }
};

const excluir = async (req, res) => {
    try {
        const { id } = req.params;

        const produto = await prisma.produto.findUnique({
            where: { id: Number(id) }
        });

         if (!produto) {
            return res.status(404).json({
                erro: "Produto não encontrado."
            });
        }

        const item = await prisma.produto.delete({
            where: { id: Number(id) }
        });

        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao excluir produto" });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
};