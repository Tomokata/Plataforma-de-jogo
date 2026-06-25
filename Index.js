/*
1. Gerar número aleatório ok
2. Definir o número máximo de tentatias ok
3. Inicializar o número de tentativas ok
4. Capitar Valor inserido ok
5. Validar se Palpite = (1-100) ok
6. Compara palpite com número secreto e exibir mensagem correspondente: ok
 6.1 Você acertou ok
 6.2 É maior ok 
 6.3 É menor ok
7. Decrementar o contador de tentativas
8. Exibir tentativas restantes
9.Terminar jogo ao atignir todas as tentativas:
 9.1 Exibir mensagem "Você perdeu! O número era "x"" 

*/  




//Gera nímero aleatório
const numeroAleatorio = Math.floor(Math.random()*100)+1
let tentativas = 10

function cal(){


//Pega o palpite digitado pelo usuário
let dadoNum = document.getElementById('num')
let palpite = Number.parseInt(dadoNum.value)


//Cria link ao elemento do html responsavel por exibir as mensagens de acerto e/ou erro
let textoPalpite = window.document.getElementById('textoPalpite')
textoPalpite.innerHTML=''

let chances = window.document.getElementById('chances')
chances.innerHTML =`Você possui ${tentativas} chances!`


//verifica se o usuário digitou um número válido
if( isNaN(palpite) || palpite <= 0){
   window.alert('Por favor, digite um número válido!')
 
}


else if(palpite === numeroAleatorio){
textoPalpite.innerHTML += 'Parabéns, você acertou!!!'
 textoPalpite.style.color ='green'
  textoPalpite.style.fontSize ='2rem'
}
// Verifica se o palpite foi menor que o número secreto e dá uma dica
else if (palpite < numeroAleatorio ){
    textoPalpite.innerHTML += 'Você errou, o número secreto é maior'
    textoPalpite.style.color ='red'
}
// Verifica se o palpite foi maior que o número secreto e dá uma dica
else {
    textoPalpite.innerHTML += 'Você errou, o número secreto é menor'
     textoPalpite.style.color ='blue'
    
}

if(palpite != numeroAleatorio ){

        tentativas --
        chances.innerHTML =`Você possui ${tentativas} chances!`
}
if(tentativas === 0){

     chances.innerHTML =`Você não possui mais chances! O número secreto era ${numeroAleatorio}!!! Reinicie a página e tente novamente!`
    
}

}
