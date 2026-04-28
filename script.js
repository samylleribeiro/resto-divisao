function calcular() {
    // 1. Pegar os valores que o usuário digitou
    let num1 = parseFloat(document.getElementById('num1').value);
    let num2 = parseFloat(document.getElementById('num2').value);
    let resultado = document.getElementById('resultado');

    // 2. Verificar se os campos não estão vazios
    if (isNaN(num1) || isNaN(num2)) {
        resultado.innerText = "Por favor, digite números válidos! ❌";
        resultado.style.color = "red";
        return;
    }
    // 3. Verificar se o segundo número não e zero
    if (num2 === 0) {
       resultado.innerText = "Erro: não e póssivel dividir por zero! ❌";
       resultado.style.color = "red";
       return; 
    }
    // 4. Fazer o cálculo
    //  calculando o resto da divisão
    let resultadoFinal = num1%num2 
   // 5. Exibir a mensagem final
    resultado.innerText = `O resto da divisão entre ${num1} e ${num2} é = ${resultadoFinal}`;
    if (resultadoFinal === 0) {
        resultado.style.color = "green";
    } else if (resultadoFinal === 1) {
        resultado.style.color = "blue";
    } else {
       resultado.style.color = "black"; 
    }
}
function Limpar() {
    // Limpa os valores dos inputs
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    
    // Limpa o texto do resultado 
    document.getElementById('resultado').innerText = "";
    document.getElementById('resultado').style.color = "black";
}