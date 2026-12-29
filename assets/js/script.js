const caixaTextoNumAlea = document.querySelector("#numeroAleatorio")
const btnSortear = document.querySelector(".sortearNum")

function numeroAleatorio(max,min){
    const numero = Math.floor(Math.random() * (max - min + 1) + min)

    return numero
}

function sortearNumero(){
    
    const numeroSorteado = numeroAleatorio(100,1)

    caixaTextoNumAlea.textContent = numeroSorteado
}


btnSortear.addEventListener("click",sortearNumero)

