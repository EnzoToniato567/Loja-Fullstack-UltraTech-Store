const prisma = require("../data/prisma");

const listar = async (req, res) => {
    try {
        const lista = await prisma.marca.findMany();
        return res.status(200).json(lista);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao listar" });
    }
};

const cadastrar = async (req, res) => {
    try {
        const marca = req.body;
        const item = await prisma.marca.create({
            data: marca
        });
        return res.status(201).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao cadastrar" });
    }
};

const buscar = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await prisma.marca.findUnique({
            where: { id: Number(id) },
            include: { produtos: true }
        });
        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao buscar" });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const dados = req.body;
        const item = await prisma.marca.update({
            where: { id: Number(id) },
            data: dados
        });
        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao atualizar" });
    }
};

const excluir = async (req, res) => {
    try {
        const { id } = req.params;

        const produtosVinculados = await prisma.produto.count({
            where: { marcaId: Number(id) }
        });

        if (produtosVinculados > 0) {
            return res.status(400).json({
                erro: `Não é possível excluir esta marca pois ela possui ${produtosVinculados} produto(s) vinculado(s).`
            }); // essa função diz que eu não posso excluir algo que está relacionado com produtos
        }

        const item = await prisma.marca.delete({
            where: { id: Number(id) }
        });

        return res.status(200).json(item);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: "Erro ao excluir" });
    }
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
};