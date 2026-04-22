const baseUrl = 'http://localhost:3000';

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
            <th>Categoria</th>
            <th>Marca</th>
            <th>Imagem</th>
        `;

        lista.forEach(item =>{
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.categoria?.nome || ''}</td>
                <td>${item.marca?.nome || ''}</td>
                <td><img src="${item.img || 'https://via.placeholder.com/50'}" width="50"></td>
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

async function carregarOpcoes(){
    const categorias = await fetch(baseUrl + '/categoria/listar').then(r => r.json());
    const marcas = await fetch(baseUrl + '/marca/listar').then(r => r.json());

    const selectCategoria = document.getElementById('categoria');
    const selectMarca = document.getElementById('marca');

    selectCategoria.innerHTML = '';
    selectMarca.innerHTML = '';

    categorias.forEach(c =>{
        selectCategoria.innerHTML += `<option value="${c.id}">${c.nome}</option>`;
    });

    marcas.forEach(m =>{
        selectMarca.innerHTML += `<option value="${m.id}">${m.nome}</option>`;
    });
}

function abrir(item){
    itemAtual = item;

    document.getElementById('tituloProduto').innerText = item.nome;
    document.getElementById('nomeEdit').value = item.nome;

    const imgEdit = document.getElementById('imgEdit');

        if(imgEdit){
            imgEdit.addEventListener("input", () => {
            const img = document.getElementById('imgProduto');
            img.src = imgEdit.value || 'https://via.placeholder.com/150';
        });
    }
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

    const tipo = document.getElementById('tipoEdit');
    if(tipo) tipo.style.display = 'none';

    document.getElementById('imgEdit').style.display = mostrar ? 'block' : 'none';
    document.getElementById('descricaoEdit').style.display = mostrar ? 'block' : 'none';
}

function salvarEdicao(){
    let atualizado;

    if(telaAtual === 'produto'){
        atualizado = {
            nome: nomeEdit.value,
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
            img: urlImagem.value,
            descricao: descricao.value,
            categoriaId: Number(categoria.value), 
            marcaId: Number(marca.value)          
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

    if(telaAtual === 'produto'){
        carregarOpcoes(); 
    }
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