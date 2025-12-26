
const url = 'http://localhost:3000/login';



function mostrarAviso(mensagem, tipo) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-mensagem');

    // 1. Define a mensagem
    toastMsg.innerText = mensagem;

    // 2. Remove classes antigas e adiciona a nova (sucesso ou erro)
    toast.className = "toast mostrar"; 
    if (tipo === 'sucesso') {
        toast.classList.add('sucesso');
    } else if (tipo === 'erro') {
        toast.classList.add('erro');
    }

    // 3. Faz sumir depois de 3 segundos (3000ms)
    setTimeout(function() {
        toast.className = toast.className.replace("mostrar", "");
    }, 3000);
}





async function login() {
  
    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('password').value;
    const loadingOverlay = document.getElementById('loading-overlay');

    

    
    if (emailDigitado === "" || senhaDigitada === "") {
        mostrarAviso('Por favor, preencha todos os campos.', 'erro');
        return;
    }



    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
    } else {
        mostrarAviso("Erro: Não encontrei a div 'loading-overlay' no HTML.", 'erro');
        return;
    }




    try {


       


        const response = await fetch(url, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({
                email: emailDigitado,
                password: senhaDigitada
            })
        });

        const dados = await response.json();

        
        if (response.ok) { 
            mostrarAviso(`Login realizado com sucesso! Bem-vindo(a), ${dados.user.name}.`, 'sucesso');
            console.log("Usuário logado:", dados.user);
            
            
        } else {
        
            mostrarAviso(`Erro: ${dados.message}`, 'erro');
        }

    } catch (error) {
        console.error("Erro de conexão:", error);''
        mostrarAviso("Erro ao conectar com o servidor. Verifique se a API está rodando.", 'erro');
    }

    finally {
        loadingOverlay.style.display = 'none';
    }

}