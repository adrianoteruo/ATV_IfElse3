function calcularIMC() {
    
    const pesoInput = document.getElementById('peso');
    const alturaInput = document.getElementById('altura');
    const resultadoDiv = document.getElementById('resultado');

  
    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

  
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = "<p class='erro'>Por favor, preencha os campos com valores válidos.</p>";
        return; 
    }

    
    const imc = peso / (altura * altura);

    
    let classificacao = '';
    let corResultado = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        corResultado = 'alerta';
    } else if (imc >= 18.5 && imc <= 24.9) {
        classificacao = 'Peso normal';
        corResultado = 'normal';
    } else if (imc >= 25 && imc <= 29.9) {
        classificacao = 'Sobrepeso';
        corResultado = 'alerta';
    } else if (imc >= 30 && imc <= 34.9) {
        classificacao = 'Obesidade grau I';
        corResultado = 'perigo';
    } else if (imc >= 35 && imc <= 39.9) {
        classificacao = 'Obesidade grau II';
        corResultado = 'perigo';
    } else { 
        classificacao = 'Obesidade grau III (mórbida)';
        corResultado = 'perigo-extremo';
    }


    resultadoDiv.innerHTML = `
        <p>Seu IMC é: <strong>${imc.toFixed(2)}</strong></p>
        <p>Classificação: <strong class="${corResultado}">${classificacao}</strong></p>
    `;
}