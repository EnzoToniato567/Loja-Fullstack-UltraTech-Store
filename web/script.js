const baseUrl = 'http://localhost:3000';

let telaAtual = 'produto';
let lista = [];
let itemAtual = null;

const cadastro = document.getElementById('cadastro');
const detalhes = document.getElementById('detalhes');

carregar();

function trocarTela(tipo){
    telaAtual = tipo;
    document.getElementById('busca').value = '';
    atualizarTitulo();
    fecharCadastro();
    fecharDetalhes();
    carregar();
}

function atualizarTitulo(){
    const tituloTela = document.getElementById('tituloTela');
    const tituloModal = document.getElementById('tituloModal');

    if(telaAtual === 'produto'){
        tituloTela.innerText = 'Produtos';
        tituloModal.innerText = 'Novo Produto';
    }
    if(telaAtual === 'categoria'){
        tituloTela.innerText = 'Categorias';
        tituloModal.innerText = 'Nova Categoria';
    }
    if(telaAtual === 'marca'){
        tituloTela.innerText = 'Marcas';
        tituloModal.innerText = 'Nova Marca';
    }
}

function carregar(){
    const tipo = telaAtual;
    fetch(baseUrl + '/' + telaAtual + '/listar')
    .then(async res => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.erro || 'Erro ao listar');
        return data;
    })
    .then(data =>{
        if (tipo !== telaAtual) return;
        lista.length = 0;
        lista.push(...data);
        listar();
    })
    .catch(erro => {
        if (tipo === telaAtual) alert(erro.message || 'Erro na API');
    });
}

function listar(){
    const thead = document.getElementById('cabecalho');
    const tbody = document.querySelector('#tabela tbody');
    const busca = document.getElementById('busca').value.trim().toLocaleLowerCase('pt-BR');
    const itens = lista.filter(item => item.nome.toLocaleLowerCase('pt-BR').includes(busca));

    thead.innerHTML = '';
    tbody.innerHTML = '';

    if(telaAtual === 'produto'){
        thead.innerHTML = `
            <th>Nome</th>
            <th>Categoria</th>
            <th>Marca</th>
            <th>Preço</th>
            <th>Imagem</th>
        `;

        itens.forEach(item =>{
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.categoria?.nome || ''}</td>
                <td>${item.marca?.nome || ''}</td>
                <td>${Number(item.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                <td><img src="${item.imagemUrl || ''}" width="50" alt=""></td>
            `;

            tr.onclick = () => abrir(item);
            tbody.appendChild(tr);
        });
    } else {
        thead.innerHTML = `<th>Nome</th>`;

        itens.forEach(item =>{
            const tr = document.createElement('tr');

            tr.innerHTML = `<td>${item.nome}</td>`;

            tr.onclick = () => abrir(item);
            tbody.appendChild(tr);
        });
    }

    if (!itens.length) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = telaAtual === 'produto' ? 5 : 1;
        td.textContent = 'Nenhum registro encontrado.';
        tr.appendChild(td);
        tbody.appendChild(tr);
    }
}

async function carregarOpcoes(sufixo = ''){
    const [resCategorias, resMarcas] = await Promise.all([
        fetch(baseUrl + '/categoria/listar'),
        fetch(baseUrl + '/marca/listar')
    ]);
    if (!resCategorias.ok || !resMarcas.ok) throw new Error('Erro ao carregar categorias e marcas');
    const categorias = await resCategorias.json();
    const marcas = await resMarcas.json();
    const selectCategoria = document.getElementById('categoria' + sufixo);
    const selectMarca = document.getElementById('marca' + sufixo);

    selectCategoria.replaceChildren();
    selectMarca.replaceChildren();
    categorias.forEach(c => selectCategoria.add(new Option(c.nome, c.id)));
    marcas.forEach(m => selectMarca.add(new Option(m.nome, m.id)));
    if (!categorias.length || !marcas.length) {
        throw new Error('Cadastre uma categoria e uma marca antes do produto');
    }
}

async function abrir(item){
    itemAtual = item;

    document.getElementById('tituloProduto').innerText = item.nome;
    document.getElementById('nomeEdit').value = item.nome;
    if (telaAtual === 'produto') {
        try {
            await carregarOpcoes('Edit');
        } catch (erro) {
            alert(erro.message);
            return;
        }
        document.getElementById('precoEdit').value = item.preco;
        document.getElementById('categoriaEdit').value = item.categoriaId;
        document.getElementById('marcaEdit').value = item.marcaId;
        document.getElementById('imgEdit').value = item.imagemUrl;
        document.getElementById('imgProduto').src = item.imagemUrl;
        document.getElementById('descricaoEdit').value = item.descricao || '';
        mostrarCamposProduto(true);
    } else {
        mostrarCamposProduto(false);
    }

    detalhes.classList.remove('oculto');
}

function mostrarCamposProduto(mostrar){
    document.getElementById('imgProduto').style.display = mostrar ? 'block' : 'none';
    document.getElementById('camposProdutoEdicao').style.display = mostrar ? 'flex' : 'none';
}

async function respostaApi(res){
    const dados = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(dados.erro || 'Erro na API');
    return dados;
}

async function salvarEdicao(){
    const nome = document.getElementById('nomeEdit').value.trim();
    if (!nome) return alert('Informe o nome');
    let atualizado;

    if(telaAtual === 'produto'){
        const preco = document.getElementById('precoEdit');
        const imagem = document.getElementById('imgEdit');
        if (!preco.value || !preco.checkValidity() || !imagem.value || !imagem.checkValidity()) {
            return alert('Informe um preço válido e a URL da imagem');
        }
        atualizado = {
            nome,
            preco: Number(preco.value),
            imagemUrl: imagem.value.trim(),
            descricao: document.getElementById('descricaoEdit').value,
            categoriaId: Number(document.getElementById('categoriaEdit').value),
            marcaId: Number(document.getElementById('marcaEdit').value)
        };
    } else {
        atualizado = { nome };
    }

    try {
        await respostaApi(await fetch(baseUrl + '/' + telaAtual + '/atualizar/' + itemAtual.id,{
            method:'PUT',
            headers:{ 'Content-Type':'application/json' },
            body: JSON.stringify(atualizado)
        }));
        alert('Atualizado!');
        fecharDetalhes();
        carregar();
    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirProduto(){
    if(!confirm('Excluir?')) return;

    try {
        await respostaApi(await fetch(baseUrl + '/' + telaAtual + '/excluir/' + itemAtual.id,{
            method:'DELETE'
        }));
        alert('Excluído!');
        fecharDetalhes();
        carregar();
    } catch (erro) {
        alert(erro.message);
    }
}

document.getElementById('formCad').addEventListener('submit', async function(e){
    e.preventDefault();

    let novo;

    if(telaAtual === 'produto'){
        novo = {
            nome: document.getElementById('nome').value.trim(),
            preco: Number(document.getElementById('preco').value),
            imagemUrl: document.getElementById('urlImagem').value.trim(),
            descricao: document.getElementById('descricao').value,
            categoriaId: Number(document.getElementById('categoria').value),
            marcaId: Number(document.getElementById('marca').value)
        };
    } else {
        novo = { nome: document.getElementById('nome').value.trim() };
    }

    try {
        await respostaApi(await fetch(baseUrl + '/' + telaAtual + '/cadastrar',{
            method:'POST',
            headers:{ 'Content-Type':'application/json' },
            body: JSON.stringify(novo)
        }));
        alert('Criado!');
        fecharCadastro();
        carregar();
    } catch (erro) {
        alert(erro.message);
    }
});

async function abrirCadastro(){
    document.getElementById('formCad').reset();
    const produto = telaAtual === 'produto';
    document.getElementById('camposProdutoCadastro').style.display = produto ? 'flex' : 'none';
    for (const id of ['preco', 'categoria', 'marca', 'urlImagem']) {
        document.getElementById(id).required = produto;
    }
    if(telaAtual === 'produto'){
        try {
            await carregarOpcoes();
        } catch (erro) {
            return alert(erro.message);
        }
    }
    cadastro.classList.remove('oculto');
}

function fecharCadastro(){
    cadastro.classList.add('oculto');
}

function fecharDetalhes(){
    detalhes.classList.add('oculto');
}

document.getElementById('imgEdit').addEventListener('input',()=>{
    document.getElementById('imgProduto').src = document.getElementById('imgEdit').value;
});

document.getElementById('busca').addEventListener('input', listar);

atualizarTitulo();
