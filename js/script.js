/**
 * Configura a data limite do nascimento
 * @author Marcelo de Castro <marcelo_olivercastro@hotmail.com>
 * @since 2026-02-24
 * @version 1.0.0
 * @description Esta função busca o campo data pelo id e aplica o atributo max com o dia atual.
 */
function configuraDataLimite(){
    const limite = new Date().toISOString().split("T")[0]
    const inputNasc = document.getElementById('nascimento')
    if(inputNasc){
        inputNasc.setAttribute('max', limite)
    }
    //alert(limite)
}

//Inicialização
document.addEventListener('DOMContentLoaded', configuraDataLimite)

/** 
*Calcula o Índice de Massa Corporal (IMC)
* @author Marcelo de Castro <marcelo_olivercastro@hotmail.com>
 * @since 2026-03-03
 * @version 1.0.0
 * @description Esta função Calcula o IMC com base no peso e altura fornecidos pelo usuário
 * @param {number} peso - O peso em kg
 * @param {number} altura - A altura da pessoa em metros
 * @returns {number} o valor do IMC calculado
 */
function calcularIMC(peso,altura) {
    const imc = peso / (altura*altura)
    return imc 
    console.log(calcularIMC(79,1.70))
}
/** 
*Calcular a classificação do (IMC)
* @author Marcelo de Castro <marcelo_olivercastro@hotmail.com>
 * @since 2026-03-03
 * @version 1.0.0
 * @description Esta função Calcula a classificação do IMC a partir do Imc informado
 * @param {number} imc - O valor do IMC
 * @returns {string} A classificação do IMC. Ex: Peso Normal, sobrepeso, etc.
 */
function obterClassificacaoIMC (imc){
    if (imc < 18.5){
        resultado = "Abaixo do Peso"
    }else if (imc < 25){
        resultado = "Peso Normal"
    } else if(imc < 30){
       resultado = "Sobrepeso"
    }  else {
        resultado = "Obesidade"
     }
     return resultado
}
console.log(obterClassificacaoIMC(37.55))


/**
 
 * função que processa o cálculo e exibe ao usuário na UI
 */


function processaCalculo(event) {
    if (event) event.preventDefault() //evita o recarregamento da página
    //captura os campos
    const nome = document.getElementById('nome').value
    const nascimento = document.getElementById('nascimento').value
    const peso = document.getElementById('peso').value
    const altura = document.getElementById('altura').value
    const divResultado = document.getElementById('resultado')
    //validacao básica
    if(!nome|| !nascimento || isNaN(peso) || isNaN(altura)){
        alert('Por favor, preencha todos os campos corretamente')
        return
    }
    //efetuando os cálculos com as funções criadas
    const imc = calcularIMC(peso, altura)
    const classificacao = obterClassificacaoIMC(imc)
    const idade = calcularIdade(nascimento)
    //mostrandp o resultado na div
    divResultado.style.display= 'block ' // exibe a div novamente na UI
    divResultado.innerHTML =  `
                              Resultado para <strong>${nome}</strong>: <br>
                              IMC: <strong>${imc.toFixed(2)}</strong><br>
                              Idade: <strong>${idade}</strong><br>
                              Status: <strong>${classificacao}</strong>    
                              ` 
}





/**
 * Calcula a idade de uma pessoa a partir do seu nascimento
 * @param {string} nascimento - A data de nascimento no formato YYYY-MM-DD
 * @returns {number} a idade calculada em anos
 */
function calcularIdade (nascimento){
const dataNasc = new Date (nascimento)
const hoje = new Date ()
let idade = hoje.getFullYear() - dataNasc.getFullYear()
const mes = hoje.getFullYear() - dataNasc.getMonth
if (mes <0 || (mes === 0 && hoje.getDate() <dataNasc.getDate() )){
    idade-- //diminui um ano da idade pois ainda não chegou a data do niver
}
return idade
}

//limpar o resultado 
document.addEventListener ('reset', () =>{
    const divResultado = document.getElementById('resultado')
    //limpa o texto da div
    divResultado.innerHTML = ''
    //oculta o elemento
    divResultado.style.display = 'nome'
})

