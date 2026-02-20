let contatos = JSON.parse(localStorage.getItem('agenda_contatos')) || [];
let idEdicao = null;

// Elementos
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');
const inputFiltro = document.getElementById('filtro');
const listaTabela = document.getElementById('lista-contatos');
const totalContatos = document.getElementById('total-contatos');
const btnSalvar = document.getElementById('btn-salvar');
const btnTema = document.getElementById('btn-tema');

// Lógica de Tema
if (localStorage.getItem('tema') === 'dark') {
    document.body.classList.add('dark-mode');
    btnTema.innerText = "☀️ Modo Claro";
}

btnTema.onclick = () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    btnTema.innerText = isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro";
    localStorage.setItem('tema', isDark ? 'dark' : 'light');
};

// Funções da Agenda
function atualizarStorage() {
    localStorage.setItem('agenda_contatos', JSON.stringify(contatos));
}

function renderizar(dados = contatos) {
    listaTabela.innerHTML = '';
    dados.forEach((contato, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${contato.nome}</td>
            <td>${contato.email}</td>
            <td>${contato.telefone}</td>
            <td>
                <button class="btn-editar" onclick="prepararEdicao(${index})">Editar</button>
                <button class="btn-excluir" onclick="removerContato(${index})">Excluir</button>
            </td>
        `;
        listaTabela.appendChild(tr);
    });
    totalContatos.innerText = contatos.length;
}

btnSalvar.addEventListener('click', () => {
    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();
    const telefone = inputTelefone.value.trim();

    if (!nome || !email || !telefone) return alert("Preencha todos os campos!");

    const contatoObj = { nome, email, telefone };

    if (idEdicao !== null) {
        contatos[idEdicao] = contatoObj;
        idEdicao = null;
        btnSalvar.innerText = "Cadastrar";
    } else {
        contatos.push(contatoObj);
    }

    atualizarStorage();
    limparCampos();
    renderizar();
});

function removerContato(index) {
    if (confirm("Excluir contato?")) {
        contatos.splice(index, 1);
        atualizarStorage();
        renderizar();
    }
}

function prepararEdicao(index) {
    const c = contatos[index];
    inputNome.value = c.nome;
    inputEmail.value = c.email;
    inputTelefone.value = c.telefone;
    idEdicao = index;
    btnSalvar.innerText = "Salvar Alterações";
    window.scrollTo(0,0);
}

inputFiltro.oninput = (e) => {
    const busca = e.target.value.toLowerCase();
    const filtrados = contatos.filter(c => c.nome.toLowerCase().includes(busca));
    renderizar(filtrados);
};

function limparCampos() {
    inputNome.value = ''; inputEmail.value = ''; inputTelefone.value = '';
}

renderizar();