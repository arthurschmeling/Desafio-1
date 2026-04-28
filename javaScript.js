function minhaFuncao() {
document.write("Olá, são lucas");
document.write("<br> <a href='index.html'> Voltar para a página inicial</a>");
}

function pergunta(){
let nome= prompt("Qual é o seu nome?");
document.getElementById("res1").innerHTML = "seu nome é : " + nome; 
alert("fim!");
}

function mostrarTexto(){
    let texto = document.getElementById("entrada").value;
    document.getElementById("res2").innerHTML = "você escreveu: " + texto;
}

function somar(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    if (isNaN(num1) || isNaN(num2)) {
        alert("Por favor, insira números válidos.");
    }else{
        let resultado = num1 + num2;
        document.getElementById("res3").innerHTML= num1 + " + " + num2 + " = " + resultado;
    }
}

function calcularMedia(){
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);
    if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        alert("Por favor, insira notas válidas.");
    } else {
        let media = (nota1 + nota2 + nota3) / 3;
        document.getElementById("res4").innerHTML = "Média: " + media.toFixed(2);

        if (media >= 7) {
            document.getElementById("res4").innerHTML += " - Aprovado";
        } else if (media >= 4) {
            document.getElementById("res4").innerHTML += " - Recuperação";
        } else {
            document.getElementById("res4").innerHTML += " - Reprovado";
        }
    }
} 

function conversorReal(){
    let real = parseFloat(document.getElementById("real").value);
    if (isNaN(real)) {
        alert("Por favor, insira um valor válido em real.");
    } else {
        let taxa = 0.2; // Taxa de conversão aproximada real para dólar
        let dolar = real * taxa;
        document.getElementById("res5").innerHTML = "Valor em Dólar: $ " + dolar.toFixed(2);
    }
}

function calcularArea(){
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);
    if (isNaN(base) || isNaN(altura)) {
        alert("Por favor, insira valores válidos para base e altura.");
    } else {
        let area = base * altura;
        document.getElementById("res6").innerHTML = "Área: " + area.toFixed(2);
    }
}

function calcularAntecessorSucessor(){
    let numero = parseFloat(document.getElementById("numero").value);
    if (isNaN(numero)) {
        alert("Por favor, insira um número válido.");
    } else {
        let antecessor = numero - 1;
        let sucessor = numero + 1;
        document.getElementById("res7").innerHTML = "Antecessor: " + antecessor + ", Sucessor: " + sucessor;
    }
}

function radarVelocidade(){
    let velocidade = parseFloat(document.getElementById("velocidade").value);
    if (isNaN(velocidade)) {
        alert("Por favor, insira uma velocidade válida.");
    } else if (velocidade > 120) {
        document.getElementById("res8").innerHTML = "INFRAÇÃO GRAVÍSSIMA!";
    } else if (velocidade > 80) {
        document.getElementById("res8").innerHTML = "MULTADO!";
    } else {
        document.getElementById("res8").innerHTML = "Velocidade dentro do limite.";
    }
}

function verificarIdade(){
    let anoNasc = parseInt(document.getElementById("anoNasc").value);
    let anoAtual = parseInt(document.getElementById("anoAtual").value);
    if (isNaN(anoNasc) || isNaN(anoAtual)) {
        alert("Por favor, insira anos válidos.");
    } else {
        let idade = anoAtual - anoNasc;
        if (idade >= 18) {
            document.getElementById("res9").innerHTML = "Você já pode dirigir!";
        } else {
            document.getElementById("res9").innerHTML = "Você ainda não tem idade para dirigir.";
        }
    }
}

function calcularIMC(){
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("alturaIMC").value);
    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Por favor, insira peso e altura válidos.");
        return;
    }

    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    document.getElementById("res10").innerHTML = "IMC: " + imc.toFixed(2) + " - " + classificacao;
}
                                                        

function simularDesconto(){
    let valor = parseFloat(document.getElementById("valorCompra").value);
    if (isNaN(valor)) {
        alert("Por favor, insira um valor válido.");
    } else {
        let desconto = valor > 500 ? 0.15 : 0.05;
        let valorFinal = valor * (1 - desconto);
        document.getElementById("res11").innerHTML = "O valor final da sua compra é R$ " + valorFinal.toFixed(2);
    }
}

function compararNumeros(){
    let numA = parseFloat(document.getElementById("numA").value);
    let numB = parseFloat(document.getElementById("numB").value);
    if (isNaN(numA) || isNaN(numB)) {
        alert("Por favor, insira números válidos.");
    } else if (numA > numB) {
        document.getElementById("res12").innerHTML = "O número " + numA + " é maior que o número " + numB;
    } else if (numB > numA) {
        document.getElementById("res12").innerHTML = "O número " + numB + " é maior que o número " + numA;
    } else {
        document.getElementById("res12").innerHTML = "Os números são iguais.";
    }
}

function verificarParImpar(){
    let numero = parseInt(document.getElementById("numeroParImpar").value);
    if (isNaN(numero)) {
        alert("Por favor, insira um número válido.");
    } else if (numero % 2 === 0) {
        document.getElementById("res13").innerHTML = "O número " + numero + " é PAR.";
    } else {
        document.getElementById("res13").innerHTML = "O número " + numero + " é ÍMPAR.";
    }
}