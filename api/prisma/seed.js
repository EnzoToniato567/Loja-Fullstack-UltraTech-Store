const prisma = require('../src/data/prisma')

async function main() {
    await prisma.$transaction(async (transaction) => {
        await transaction.produto.deleteMany()
        await transaction.categoria.deleteMany()
        await transaction.marca.deleteMany()

        const categorias = await Promise.all([
            transaction.categoria.create({ data: { nome: 'Notebooks' } }),
            transaction.categoria.create({ data: { nome: 'Periféricos' } }),
            transaction.categoria.create({ data: { nome: 'Monitores' } })
        ])
        console.log('Categorias de teste cadastradas.')

        const marcas = await Promise.all([
            transaction.marca.create({ data: { nome: 'Dell' } }),
            transaction.marca.create({ data: { nome: 'Lenovo' } }),
            transaction.marca.create({ data: { nome: 'Logitech' } }),
            transaction.marca.create({ data: { nome: 'Redragon' } }),
            transaction.marca.create({ data: { nome: 'HyperX' } }),
            transaction.marca.create({ data: { nome: 'LG' } })
        ])
        console.log('Marcas de teste cadastradas.')

        await Promise.all([
            transaction.produto.create({
                data: {
                    nome: 'Notebook Dell Inspiron 15',
                    descricao: 'Notebook para trabalho e estudos com tela de 15 polegadas.',
                    preco: 3899.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/notebook-dell-inspiron-15-3000-3501-a25p-intel-core-i3-4gb-256gb-ssd-156-led-windows-10/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[0].id,
                    marcaId: marcas[0].id
                }
            }),
            transaction.produto.create({
                data: {
                    nome: 'Notebook Lenovo IdeaPad Slim 3',
                    descricao: 'Notebook compacto para tarefas do dia a dia.',
                    preco: 3299.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/notebook-lenovo-ideapad-slim-3-15-3000-3501-a25p-intel-core-i3-4gb-256gb-ssd-156-led-windows-10/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[0].id,
                    marcaId: marcas[1].id
                }
            }),
            transaction.produto.create({
                data: {
                    nome: 'Mouse sem fio Logitech M185',
                    descricao: 'Mouse sem fio compacto para uso diário.',
                    preco: 89.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/mouse-sem-fio-logitech-m185/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[1].id,
                    marcaId: marcas[2].id
                }
            }),
            transaction.produto.create({
                data: {
                    nome: 'Teclado mecânico Redragon Kumara',
                    descricao: 'Teclado mecânico compacto para jogos e digitação.',
                    preco: 249.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/teclado-mecanico-redragon-kumara/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[1].id,
                    marcaId: marcas[3].id
                }
            }),
            transaction.produto.create({
                data: {
                    nome: 'Headset HyperX Cloud Stinger 2',
                    descricao: 'Headset com microfone para jogos e chamadas.',
                    preco: 299.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/headset-hyperx-cloud-stinger-2/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[1].id,
                    marcaId: marcas[4].id
                }
            }),
            transaction.produto.create({
                data: {
                    nome: 'Monitor LG UltraGear 24',
                    descricao: 'Monitor de 24 polegadas para jogos e trabalho.',
                    preco: 899.90,
                    imagemUrl: 'https://a-static.mlcdn.com.br/450pxx450px/monitor-lg-ultragear-24/magazineluiza/228079200/f8f58ba97a41121ab0fcd6a651946519.jpg',
                    categoriaId: categorias[2].id,
                    marcaId: marcas[5].id
                }
            })
        ])
        console.log('Produtos de teste cadastrados.')
    })
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })