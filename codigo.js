const texto = document.getElementById("texto")
const botao = document.getElementById("botao")
const senha = "03122010"

botao.addEventListener("click",()=>{
    const cupom = document.getElementById("cupom").value.trim().toUpperCase()

    if (cupom==senha){

        texto.textContent="Parabens! você ganhou um console gamer de última geração!, entre em contato conosco para resgatar seu prêmio"
        botao.textContent="resgatado"
    }else{
          texto.textContent="cupom inválido"
    }
  
  
});
