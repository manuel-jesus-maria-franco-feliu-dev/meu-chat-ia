console.log("Meu chat IA iniciado!");

const campoMensagem = document.getElementById("mensagem");
const formulario = document.getElementById("formulario");
const areaMensagens = document.getElementById("mensagens");

 function adicionarMensagem(texto, remetente){
        const novaMensagem = document.createElement("div");
        novaMensagem.className = "mensagem";
        
        if(remetente === "usuario"){
                    novaMensagem.className = "mensagem mensagem-usuario";        }
        else{
            novaMensagem.className = "mensagem mensagem-ia";
        }
        novaMensagem.textContent= texto;
        areaMensagens.appendChild(novaMensagem);
    }

campoMensagem.addEventListener("input", function(){
    console.log(campoMensagem.value)
    campoMensagem.style.height = "auto";
})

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