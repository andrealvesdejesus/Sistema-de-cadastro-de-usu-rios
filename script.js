/*Desenvolva um programa que seja possível manipular um conjunto de dados simulando um cadastro de usuários com os dados CPF, nome, data de nascimento e e-mail. 
O sistema deverá permitir:
Incluir usuário
Alterar usuário
Excluir usuário
Pesquisar usuário pelo nome;
Listar os usuários cadastrado;
Crie a interface em HTML a para realizar a manipulação e apresentação dos valores*/

// 1. Banco de Dados.
    let usuarios = [];

    // 2. Função para Incluir ou Alterar.
    function salvarUsuario() {
        let cpfVal = document.getElementById("cpf").value;
        let nomeVal = document.getElementById("nome").value;
        let dataVal = document.getElementById("dataNasc").value;
        let emailVal = document.getElementById("email").value;

        if (!cpfVal || !nomeVal) return alert("CPF e Nome são obrigatórios!");

        // Verifica se o CPF já existe.
        let index = usuarios.findIndex(u => u.cpf === cpfVal);

        if (index !== -1) {
            // Se já existe, altera.
            usuarios[index] = { cpf: cpfVal, nome: nomeVal, data: dataVal, email: emailVal };
            alert("Usuário atualizado!");
        } else {
            // Se não existe, inclui.
            usuarios.push({ cpf: cpfVal, nome: nomeVal, data: dataVal, email: emailVal });
            alert("Usuário cadastrado!");
        }

        limparCampos();
        listarTudo();
    }

    // 3. Função para Listar Usuários.
    function listarTudo(dadosParaExibir = usuarios) {
        let container = document.getElementById("listaUsuarios");
        container.innerHTML = "<h4>Lista de Cadastrados:</h4>";

        dadosParaExibir.forEach(user => {
            container.innerHTML += `
                <div class="user-card">
                    <b>Nome:</b> ${user.nome} <br>
                    <b>CPF:</b> ${user.cpf} | <b>E-mail:</b> ${user.email} <br>
                    <button class="btn-edit" onclick="prepararEdicao('${user.cpf}')">Editar</button>
                    <button class="btn-del" onclick="excluir('${user.cpf}')">Excluir</button>
                </div>
            `;
        });
    }

    // 4. Função para Excluir.
    function excluir(cpf) {
        if (confirm("Deseja realmente excluir este usuário?")) {
            usuarios = usuarios.filter(u => u.cpf !== cpf);
            listarTudo();
        }
    }

    // 5. Função para Pesquisar por Nome.
    function pesquisar() {
        let busca = document.getElementById("nome").value.toLowerCase();
        let filtrados = usuarios.filter(u => u.nome.toLowerCase().includes(busca));
        
        if (filtrados.length > 0) {
            listarTudo(filtrados);
        } else {
            alert("Nenhum usuário encontrado com esse nome.");
        }
    }

    // 6. Funções Auxiliares.
    function prepararEdicao(cpf) {
        let user = usuarios.find(u => u.cpf === cpf);
        document.getElementById("cpf").value = user.cpf;
        document.getElementById("nome").value = user.nome;
        document.getElementById("dataNasc").value = user.data;
        document.getElementById("email").value = user.email;
    }

    function limparCampos() {
        document.getElementById("cpf").value = "";
        document.getElementById("nome").value = "";
        document.getElementById("dataNasc").value = "";
        document.getElementById("email").value = "";
    }
