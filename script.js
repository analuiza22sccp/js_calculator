//liga o input "tela" com o JAVASCRIPT
const tela =document.getElementById("tela")

 // funçao que será chamada toda vez que quisermos adicionar um valor
 function adicionarValor(valor){  // parametos sao regras para conseguir executar a funçao
    tela.value += valor  //valores da tela
 }
 // funçao para apagar valores da tela
 function limpar(){
    tela.value = "" // "" limpa/deixa o campo limpo
 }
 // funçao que deleta um numero só
 function deletar(){
    tela.value = tela.value.slice(0, -1)
 }
 //funçao para dar o resuldado
 function resultado(){
    try{//avalia a expressão textual (ex.: "2+3+4" e coloca o resultado na tela)
        tela.value = eval(tela.value)
        // ATENÇAO: eval executa código JavaScript - funciona para expressoes matematicas simples, mas requer  cuidado com entrada do usuariao

    } 
    catch(erro){
        tela.value = "erro"
        //quando o usuario digitar algo diferente do que o esperado, vai mandar uma mensagem de "erro"
    } 
 }

 //adicionando evento do tlecado
 document.addEventListener("keydown", function(evento){
    const tleca = evento.key
    //se for numero ou operador permitido, adiciona à tela
    if("0123456789+-*/.".includes(tleca)){// verifica se a tecla pressionada (ex.: "2" , "+")
        adicionarValor(tleca)
    }

    if(tleca === "Enter" || tleca === "=" ){
        resultado(tleca);
    }
    //Backspace para apagar o último numero
    if(tleca === "Backspace"  ){
        // se a tleca for  Backspace (tleca de apagar para trás)
        deletar(tleca); // renove o último caracteres da tela 
    } 
    //Esc para limpar tudo
    if(tleca === "Escape" ){ // se a tleca for Escape (esc) 
        limpar(tleca); // limpa todo o display
    }  
}
)
