console.log("Meu chat IA iniciado!");

const campoMensagem = document.getElementById("mensagem");
const formulario = document.getElementById("formulario");

campoMensagem.addEventListener("input", function(){
    console.log(campoMensagem.value)
})

formulario.addEventListener("submit", function(event){
    event.preventDefault();
    const mensagem = campoMensagem.value.trim();
    if (mensagem === ""){
        console.log("mensagem vazia")
    }        
    else{
        console.log(mensagem);
        campoMensagem.value = ""
    } 
});

console.log(campoMensagem);