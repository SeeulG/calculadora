function calcular(operacion) {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(num1) || isNaN(num2)) {
    resultado.textContent = 'Resultado: Por favor ingresa dos números válidos.';
    return;
  }

  let res;

  switch (operacion) {
    case 'suma':
      res = num1 + num2;
      break;
    case 'resta':
      res = num1 - num2;
      break;
    case 'multiplicacion':
      res = num1 * num2;
      break;
    case 'division':
      if (num2 === 0) {
        resultado.textContent = 'Resultado: No se puede dividir entre cero.';
        return;
      }
      res = num1 / num2;
      break;
  }

  resultado.textContent = `Resultado: ${res}`;
}