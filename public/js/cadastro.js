const url = 'http://localhost:3000/cadastro';

function mostrarAviso(mensagem, tipo) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-mensagem');

    toastMsg.innerText = mensagem;
    toast.className = "toast mostrar"; 
    
    if (tipo === 'sucesso') toast.classList.add('sucesso');
    else if (tipo === 'erro') toast.classList.add('erro');

    setTimeout(() => {
        toast.className = toast.className.replace("mostrar", "");
    }, 3000);
}

async function cadastrar() {
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const cpf = document.getElementById('cpf').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loadingOverlay = document.getElementById('loading-overlay');

    if (!name || !age || !cpf || !phone || !email || !password) {
        mostrarAviso('Preencha todos os campos!', 'erro');
        return;
    }

    if (loadingOverlay) loadingOverlay.style.display = 'flex';

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, age, cpf, phone, email, password })
        });

        const dados = await response.json();

        if (response.ok) {
            mostrarAviso('Cadastro realizado com sucesso!', 'sucesso');
            setTimeout(() => {
                window.location.href = "../../index.html"; // Volta para o login
            }, 2000);
        } else {
            mostrarAviso(dados.message || 'Erro ao cadastrar.', 'erro');
        }

    } catch (error) {
        console.error(error);
        mostrarAviso('Erro de conexão com o servidor.', 'erro');
    } finally {
        if (loadingOverlay) loadingOverlay.style.display = 'none';
    }
}