console.log("Meu chat IA iniciado!");

const campoMensagem = document.getElementById("mensagem");
const formulario = document.getElementById("formulario");
const areaMensagens = document.getElementById("mensagens");

 function adicionarMensagem(texto, remetente) {
    const novaMensagem = document.createElement("div");
    novaMensagem.classList.add("mensagem", `mensagem-${remetente}`);

    if (remetente === "ia") {
        // Converte Markdown (**, ###, -, etc.) para HTML formatado
        novaMensagem.innerHTML = marked.parse(texto);
    } else {
        // Mantém o texto do usuário seguro (sem interpretar HTML)
        novaMensagem.textContent = texto;
    }

    areaMensagens.appendChild(novaMensagem);
    // Rola automaticamente para a última mensagem
    areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

// Enviar com Enter e quebrar linha com Shift + Enter
campoMensagem.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault(); // Evita pular linha
        formulario.dispatchEvent(new Event("submit")); // Dispara o envio do formulário
    }
});

formulario.addEventListener("submit", async function(event){
    event.preventDefault();
    const mensagem = campoMensagem.value.trim();
    
    if (mensagem === ""){
        console.log("mensagem vazia")
    }        
    else{
        adicionarMensagem(mensagem, "usuario")
        
        const respostaServidor = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                mensagem: mensagem
            })
        });
        const dados = await respostaServidor.json();
        adicionarMensagem(dados.resposta, "ia");
        
        //const novaMensagem = document.createElement("div");
        //novaMensagem.className = "mensagem mensagem-usuario";
        //novaMensagem.textContent = mensagem;
        //areaMensagens.appendChild(novaMensagem);
        console.log(mensagem);
        campoMensagem.value = ""
    } 
});