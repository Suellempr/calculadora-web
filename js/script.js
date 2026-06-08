console.log("clicou");

var primeiroNumero = "";
var segundoNumero = "";
var operador = "";

function limpar() {
  document.getElementById("visor").value = "";
}
function apagar() {
  let visor = document.getElementById("visor");

  visor.value = visor.value.slice(0, -1);
}
function calcular() {
  //1. números aparecem
  //2. operador é guardado
  //3. segundo número é digitado
  //4. "=" realiza cálculo
  //5. mostrar resultado
  segundoNumero = document.getElementById("visor").value.split(" ")[2];
  var resultado;

  if (operador === "+") {
    resultado = parseFloat(primeiroNumero) + parseFloat(segundoNumero);
  } else if (operador === "-") {
    resultado = parseFloat(primeiroNumero) - parseFloat(segundoNumero);
  } else if (operador === "*") {
    resultado = parseFloat(primeiroNumero) * parseFloat(segundoNumero);
  } else if (operador === "/") {
    resultado = parseFloat(primeiroNumero) / parseFloat(segundoNumero);
  } else if (operador === "%") {
    resultado = (parseFloat(primeiroNumero) * parseFloat(segundoNumero)) / 100;
  }

  console.log(primeiroNumero, operador, segundoNumero, resultado);

  document.getElementById("visor").value = resultado;
  limparVariaveis();
}

function limparVariaveis() {
  primeiroNumero = "";
  segundoNumero = "";
  operador = "";
}

function mostrarNumero(numero) {
  document.getElementById("visor").value += numero;
}
function definirOperacao(op) {
  var expressao = "operacao";

  if (operador === "") {
    primeiroNumero = document.getElementById("visor").value;
  }
  document.getElementById("visor").value =
    primeiroNumero + " " + op + " " + segundoNumero;
  operador = op;

  //    document.getElementById("visor").value = ""
}

//criar a funcao calcular e implementar as operacoes de soma, subtracao, multiplicacao e divisao
