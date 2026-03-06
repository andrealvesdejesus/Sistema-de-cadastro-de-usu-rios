<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sistema de cadastro de usuários</title>
 <script src= "script.js" defer> </script>
 <style>
       
        body { font-family: sans-serif; background: #f4f4f4; padding: 20px; }
        .container { background: white; padding: 20px; border-radius: 8px; max-width: 600px; margin: auto; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        input { width: 100%; padding: 8px; margin: 5px 0 15px; box-sizing: border-box; }
        button { padding: 10px 15px; cursor: pointer; border: none; border-radius: 4px; color: white; margin-right: 5px; }
        .btn-add { background: #28a745; }
        .btn-search { background: #007bff; }
        .lista { margin-top: 20px; border-top: 2px solid #eee; padding-top: 10px; }
        .user-card { background: #fafafa; border: 1px solid #ddd; padding: 10px; margin-bottom: 5px; position: relative; }
        .btn-del { background: #dc3545; font-size: 12px; }
        .btn-edit { background: #ffc107; color: black; font-size: 12px; }
    </style>
</head>

<body>
<div class="container">
    <h2>Cadastro de Usuários</h2>
    
    <label>CPF (Apenas números):</label>
    <input type="text" id="cpf" maxlength="11">
    
    <label>Nome Completo:</label>
    <input type="text" id="nome">
    
    <label>Data de Nascimento:</label>
    <input type="date" id="dataNasc">
    
    <label>E-mail:</label>
    <input type="email" id="email">

    <button class="btn-add" onclick="salvarUsuario()">Salvar / Atualizar</button>
    <button class="btn-search" onclick="pesquisar()">Pesquisar por Nome</button>
    <button style="background: #6c757d;" onclick="listarTudo()">Listar Todos</button>

    <div class="lista" id="listaUsuarios">
        </div>
</div>
</body>
</html>
