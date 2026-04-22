const baseUrl = 'https://SEU-BACKEND-AQUI.vercel.app';

let telaAtual = 'produto';
let lista = [];
let itemAtual = null;

const cadastro = document.getElementById('cadastro');
const detalhes = document.getElementById('detalhes');

carregar();

function trocarTela(tipo){
    telaAtual = tipo;
    atualizarTitulo();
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
    fetch(baseUrl + '/' + telaAtual + '/listar')
    .then(res => res.json())
    .then(data =>{
        lista.length = 0;
        lista.push(...data);
        listar();
    })
    .catch(()=> alert('Erro na API'));
}

function listar(){
    const thead = document.getElementById('cabecalho');
    const tbody = document.querySelector('#tabela tbody');

    thead.innerHTML = '';
    tbody.innerHTML = '';

    if(telaAtual === 'produto'){
        thead.innerHTML = `
            <th>Nome</th>
            <th>Tipo</th>
            <th>Imagem</th>
        `;

        lista.forEach(item =>{
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.tipo || ''}</td>
                <td><img src="${item.img}"></td>
            `;

            tr.onclick = () => abrir(item);
            tbody.appendChild(tr);
        });
    } else {
        thead.innerHTML = `<th>Nome</th>`;

        lista.forEach(item =>{
            const tr = document.createElement('tr');

            tr.innerHTML = `<td>${item.nome}</td>`;

            tr.onclick = () => abrir(item);
            tbody.appendChild(tr);
        });
    }
}

function abrir(item){
    itemAtual = item;

    document.getElementById('tituloProduto').innerText = item.nome;
    document.getElementById('nomeEdit').value = item.nome;

    if(telaAtual === 'produto'){
        document.getElementById('imgProduto').src = item.img;
        document.getElementById('tipoEdit').value = item.tipo;
        document.getElementById('imgEdit').value = item.img;
        document.getElementById('descricaoEdit').value = item.descricao;

        mostrarCamposProduto(true);
    } else {
        mostrarCamposProduto(false);
    }

    detalhes.classList.remove('oculto');
}

function mostrarCamposProduto(mostrar){
    document.getElementById('imgProduto').style.display = mostrar ? 'block' : 'none';
    document.getElementById('tipoEdit').style.display = mostrar ? 'block' : 'none';
    document.getElementById('imgEdit').style.display = mostrar ? 'block' : 'none';
    document.getElementById('descricaoEdit').style.display = mostrar ? 'block' : 'none';
}

function salvarEdicao(){
    let atualizado;

    if(telaAtual === 'produto'){
        atualizado = {
            nome: nomeEdit.value,
            tipo: tipoEdit.value,
            img: imgEdit.value,
            descricao: descricaoEdit.value
        };
    } else {
        atualizado = { nome: nomeEdit.value };
    }

    fetch(baseUrl + '/' + telaAtual + '/atualizar/' + itemAtual.id,{
        method:'PUT',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(atualizado)
    })
    .then(()=>{
        alert('Atualizado!');
        fecharDetalhes();
        carregar();
    });
}

function excluirProduto(){
    if(!confirm('Excluir?')) return;

    fetch(baseUrl + '/' + telaAtual + '/excluir/' + itemAtual.id,{
        method:'DELETE'
    })
    .then(()=>{
        alert('Excluído!');
        fecharDetalhes();
        carregar();
    });
}

document.getElementById('formCad').addEventListener('submit', function(e){
    e.preventDefault();

    let novo;

    if(telaAtual === 'produto'){
        novo = {
            nome: nome.value,
            tipo: tipo.value,
            img: urlImagem.value,
            descricao: descricao.value
        };
    } else {
        novo = { nome: nome.value };
    }

    fetch(baseUrl + '/' + telaAtual + '/cadastrar',{
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(novo)
    })
    .then(()=>{
        alert('Criado!');
        fecharCadastro();
        carregar();
    });
});

function abrirCadastro(){
    cadastro.classList.remove('oculto');
}

function fecharCadastro(){
    cadastro.classList.add('oculto');
}

function fecharDetalhes(){
    detalhes.classList.add('oculto');
    mostrarCamposProduto(true);
}

imgEdit.addEventListener("input",()=>{
    imgProduto.src = imgEdit.value;
});

atualizarTitulo();