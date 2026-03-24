//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Jogo do número secreto!";
//let paragrafo = document.querySelector("p");
//paragrafo.innerHTML = "Escolha um número entre 1 e 10";
//Acima passamos o texto para o HTML um por um (h1 e p = tag)
//Abaixo criamos uma "função de passar texto", evitando repetir código
let listaNumerosSorteados = []; //Para criar listas, usar []
let numeroLimite = 10; //Listas começam do 0, ou seja, 0 = primeiro item
let numeroSecreto = gerarNumeroAleatorio(); //Ex: let frutas = ["Maçã", "Banana"]
let tentativa = 1;                          //frutas [0] é "Maçã" e frutas [1] é "Banana"
function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);//document serve para trazer algum elemento do HTML
    campo.innerHTML = texto; 
}
//querrySelector() seleciona o elemento
//tag e texto dizem "onde" e "oque" estará escrito na tela
//Basicamente o campo é onde, e nesse campo vai ter um texto
//Pra puxar do HTML: document - e para levar pro HTML: innerHTML

exibirMensagemInicial();
function exibirMensagemInicial() {
    exibirTexto("h1", "Jogo do número secreto!"); // No lugar da tag, coloco a indicação de
    exibirTexto("p", "Escolha um número entre 1 e 10"); // onde está o texto no HTML
} // Como vou querer incluir essas mensagens ao reiniciar jogo, criei esta função
  // para evitar repetir código mais adiante
    //Para verificar o chute, neste caso usará modelo boolean (true/false)
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosLista = listaNumerosSorteados.length;
    if (quantidadeElementosLista == numeroLimite) {
        listaNumerosSorteados = [];
    } 
    if (listaNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}  
//return parseInt(Math.random() * 10 + 1);
//Usamos o "return" por que senão ele só geraria o número aleatório,
  //queremos que ele retorne a informação
  function verificarChute() {
        let chute = document.querySelector("input").value;
        console.log(chute == numeroSecreto); //input é o campo do chute e value o valor chutado
        if (chute == numeroSecreto) {
        exibirTexto("h1", "Acertou :)");
        document.getElementById("reiniciar").removeAttribute("disabled");
        //Aqui removi o disabled do HTML sem mexer diratamente no HTML
        let palavraTentativa = tentativa > 1? "tentativas" : "tentativa";
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativa} ${palavraTentativa}`;
        exibirTexto("p", mensagemTentativas);
        } else {
        if(chute > numeroSecreto) {
            exibirTexto("p", `O número é menor que ${chute}`)
            exibirTexto("h1", "Quase lá!");
        } else {
                exibirTexto("p", `O número é maior que ${chute}`);
                exibirTexto("h1", "Quase lá!");
            } //Lembrar que tudo que acontece na function, 
tentativa++;   //vai DENTRO da function
limparCampo();
        }         
} 
function limparCampo() {
    chute = document.querySelector("input");
    chute.value = "";
  } //Criei esta função para limpar o chute a cada tentativa
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    exibirMensagemInicial();
    tentativa = 1;
    document.getElementById("reiniciar").setAttribute("disabled", true);
} //Para reiniciar jogo ao clicar, trazemos as informações prévias do código
  //para a nova função, indicando que o jogo recomeçou 