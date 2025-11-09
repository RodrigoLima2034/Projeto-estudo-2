const form = document.getElementById('form');
const saida = document.getElementById('saida');
const valorImc = document.getElementById('valorImc');
const classificacaoEl = document.getElementById('classificacao');
const pesoIdealEl = document.getElementById('pesoIdeal');
const deltaPesoEl = document.getElementById('deltaPeso');
const barra = document.getElementById('barra');

// Função para calcular o IMC
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const idade = document.getElementById('idade').value;
  const peso = parseFloat(document.getElementById('peso').value.replace(',', '.'));
  const altura = parseFloat(document.getElementById('altura').value.replace(',', '.'));

  if (!peso || !altura || altura <= 0 || peso <= 0) {
    alert('Por favor, preencha peso e altura válidos.');
    return;
  }

  const imc = peso / (altura * altura);
  const imcFormatado = imc.toFixed(2);
  const pesoIdeal = 22 * (altura * altura);
  const diferenca = peso - pesoIdeal;

  // Classificação
  let cls = { texto: '', cor: '', pct: 0 };
  if (imc < 18.5) cls = { texto: 'Abaixo do peso', cor: '#3b82f6', pct: 20 };
  else if (imc <= 24.9) cls = { texto: 'Peso normal', cor: '#16a34a', pct: 45 };
  else if (imc <= 29.9) cls = { texto: 'Sobrepeso', cor: '#f59e0b', pct: 65 };
  else if (imc <= 34.9) cls = { texto: 'Obesidade Grau I', cor: '#f97316', pct: 80 };
  else if (imc <= 39.9) cls = { texto: 'Obesidade Grau II', cor: '#dc2626', pct: 90 };
  else cls = { texto: 'Obesidade Grau III', cor: '#991b1b', pct: 100 };

  // Atualiza visual
  valorImc.textContent = imcFormatado;
  classificacaoEl.textContent = cls.texto;
  classificacaoEl.style.color = cls.cor;

  pesoIdealEl.textContent = `Peso ideal: ${pesoIdeal.toFixed(1)} kg`;

  if (diferenca > 0) {
    deltaPesoEl.textContent = `→ Precisa perder cerca de ${Math.abs(diferenca).toFixed(1)} kg.`;
  } else if (diferenca < 0) {
    deltaPesoEl.textContent = `→ Precisa ganhar cerca de ${Math.abs(diferenca).toFixed(1)} kg.`;
  } else {
    deltaPesoEl.textContent = `🎯 Você está no peso ideal!`;
  }

  barra.style.width = cls.pct + '%';
  barra.style.background = cls.cor;

  saida.hidden = false;
});

// Botão limpar
document.getElementById('limpar').addEventListener('click', () => {
  form.reset();
  saida.hidden = true;
  barra.style.width = '0%';
});

// Botão copiar
document.getElementById('copiar').addEventListener('click', async () => {
  const texto = `IMC: ${valorImc.textContent} - ${classificacaoEl.textContent} - ${pesoIdealEl.textContent}`;
  try {
    await navigator.clipboard.writeText(texto);
    alert('✅ Resultado copiado para a área de transferência!');
  } catch {
    alert('❌ Não foi possível copiar.');
  }
});

// Botão compartilhar
document.getElementById('compartilhar').addEventListener('click', async () => {
  const texto = `Meu IMC: ${valorImc.textContent} (${classificacaoEl.textContent}). Peso ideal: ${pesoIdealEl.textContent}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Meu IMC', text: texto });
    } catch {
      /* usuário cancelou */
    }
  } else {
    try {
      await navigator.clipboard.writeText(texto);
      alert('Texto copiado! Cole onde quiser compartilhar.');
    } catch {
      alert('Não foi possível compartilhar.');
    }
  }
});

// Botão baixar página
document.getElementById('baixar').addEventListener('click', () => {
  const html = `<!doctype html>\n${document.documentElement.outerHTML}`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'calculadora-imc.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
