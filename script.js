const prompts = [
  {
    titulo: 'Variáveis com exemplos simples',
    foco: 'Variáveis',
    texto: 'Explique o conceito de variável para um aluno iniciante, usando exemplo de idade, nota e nome. Depois faça duas perguntas para verificar se ele entendeu.'
  },
  {
    titulo: 'Entrada, processamento e saída',
    foco: 'EPS',
    texto: 'Ajude o aluno a identificar entrada, processamento e saída em um problema de cálculo de média. Não entregue o algoritmo completo no início.'
  },
  {
    titulo: 'Condicional sem entregar a resposta',
    foco: 'Condicionais',
    texto: 'Dê pistas graduais para criar um algoritmo que verifica se um número é positivo, negativo ou zero.'
  },
  {
    titulo: 'Laços de repetição',
    foco: 'Repetição',
    texto: 'Explique quando usar enquanto, repita e para. Use exemplos curtos e peça ao aluno para escolher a melhor estrutura em três situações.'
  },
  {
    titulo: 'Teste de mesa',
    foco: 'Teste de mesa',
    texto: 'Monte um teste de mesa para um algoritmo que soma cinco números. Mostre passo, valor lido, soma acumulada e explicação.'
  },
  {
    titulo: 'Correção de erro lógico',
    foco: 'Debug',
    texto: 'Analise o pseudocódigo abaixo, encontre erros de lógica e sintaxe, explique o problema e proponha uma correção comentada.'
  },
  {
    titulo: 'Perguntas socráticas',
    foco: 'Metodologia',
    texto: 'Atue como tutor. Faça perguntas ao aluno para que ele descubra o erro sozinho antes de apresentar a solução.'
  },
  {
    titulo: 'Criar exercício parecido',
    foco: 'Prática',
    texto: 'Crie um exercício parecido com o problema resolvido, mudando o contexto, mantendo o mesmo conceito e incluindo gabarito ao final.'
  }
];

const wizardSteps = [
  `<h4>1. Entender o problema</h4><p>Leia o enunciado e responda: quais dados serão informados? O que precisa ser calculado? Qual resultado deve aparecer?</p><ul><li>Entrada: dados fornecidos pelo usuário.</li><li>Processamento: cálculos ou decisões.</li><li>Saída: resposta apresentada.</li></ul>`,
  `<h4>2. Planejar a solução</h4><p>Antes de programar, escreva as variáveis necessárias e o caminho lógico.</p><p><strong>Exemplo:</strong> Para calcular média, use nota1, nota2 e media.</p>`,
  `<h4>3. Escrever o algoritmo</h4><p>Use pseudocódigo organizado: declaração de variáveis, leitura dos dados, processamento e apresentação da saída.</p><pre>media &lt;- (nota1 + nota2) / 2</pre>`,
  `<h4>4. Testar a solução</h4><p>Escolha valores simples e faça um teste de mesa. Verifique se o resultado bate com o esperado.</p><p>Se algo der errado, revise fórmulas, condições e ordem das instruções.</p>`
];

let interactions = 0;
const sections = document.querySelectorAll('.section');
const menuItems = document.querySelectorAll('.menu-item');
const sectionTitle = document.getElementById('sectionTitle');
const titleMap = {
  chat: 'Assistente de Estudos com IA',
  prompts: 'Banco de Prompts',
  exercicios: 'Exercícios Guiados',
  'teste-mesa': 'Teste de Mesa',
  correcao: 'Correção de Erros',
  relatorio: 'Evidências do Protótipo'
};

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    sections.forEach(sec => sec.classList.remove('active-section'));
    document.getElementById(item.dataset.section).classList.add('active-section');
    sectionTitle.textContent = titleMap[item.dataset.section];
  });
});

function renderPrompts() {
  const grid = document.getElementById('promptGrid');
  grid.innerHTML = prompts.map((p, index) => `
    <article class="prompt-card">
      <span class="label">${p.foco}</span>
      <h4>${p.titulo}</h4>
      <p>${p.texto}</p>
      <button data-prompt-index="${index}">Usar no chat</button>
    </article>
  `).join('');
  document.getElementById('promptCount').textContent = prompts.length;
  grid.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('[data-section="chat"]').click();
      document.getElementById('studentInput').value = prompts[btn.dataset.promptIndex].texto;
    });
  });
}

function addMessage(type, html) {
  const box = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `message ${type}`;
  div.innerHTML = html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function gerarResposta(texto, modo, foco) {
  const lower = texto.toLowerCase();
  if (modo === 'teste' || lower.includes('teste de mesa')) {
    return `<strong>Assistente:</strong><p>Vamos montar um teste de mesa. Primeiro identifique as variáveis. Depois escolha valores pequenos e acompanhe cada mudança.</p><ol><li>Liste as entradas.</li><li>Anote o valor inicial das variáveis.</li><li>Execute uma linha por vez.</li><li>Confira se a saída final faz sentido.</li></ol>`;
  }
  if (modo === 'corrigir' || lower.includes('erro') || lower.includes('corrigir')) {
    return `<strong>Assistente:</strong><p>Vou analisar como tutor. Procure primeiro três pontos: declaração das variáveis, fórmula usada e fechamento das estruturas. Um erro comum é esquecer parênteses em expressões como média.</p><p><strong>Pergunta para você:</strong> a operação que deve acontecer primeiro está realmente indicada no algoritmo?</p>`;
  }
  if (modo === 'pista') {
    return `<strong>Assistente:</strong><p>Não vou entregar a resposta completa. Pense nestas pistas:</p><ul><li>Qual dado o usuário precisa informar?</li><li>Qual condição precisa ser testada?</li><li>Quais respostas diferentes podem aparecer?</li></ul><p>Depois tente escrever apenas a estrutura principal do algoritmo.</p>`;
  }
  if (modo === 'desafio') {
    return `<strong>Assistente:</strong><p>Desafio parecido: crie um algoritmo que leia duas notas, calcule a média e informe se o aluno está aprovado, em recuperação ou reprovado.</p><p><strong>Critérios:</strong> média maior ou igual a 7: aprovado; média entre 5 e 6,9: recuperação; menor que 5: reprovado.</p>`;
  }
  return `<strong>Assistente:</strong><p>Vamos estudar <strong>${foco}</strong> de forma simples. Primeiro, tente separar o problema em três partes: o que entra, o que será feito com os dados e o que deve sair na tela.</p><p>Exemplo: se o problema pede a média de duas notas, as entradas são as notas, o processamento é a fórmula da média, e a saída é o valor calculado ou uma mensagem.</p><p><strong>Agora responda:</strong> no seu problema, quais são as entradas?</p>`;
}

function enviarChat() {
  const input = document.getElementById('studentInput');
  const texto = input.value.trim();
  if (!texto) return;
  const modo = document.getElementById('modoAssistente').value;
  const foco = document.getElementById('focoSelect').selectedOptions[0].textContent;
  addMessage('user', `<strong>Aluno:</strong><p>${escapeHTML(texto)}</p>`);
  setTimeout(() => addMessage('bot', gerarResposta(texto, modo, foco)), 200);
  input.value = '';
  interactions++;
  document.getElementById('interactionCount').textContent = interactions;
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[tag]));
}

document.getElementById('sendBtn').addEventListener('click', enviarChat);
document.getElementById('studentInput').addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'Enter') enviarChat();
});
document.querySelectorAll('.quick').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('studentInput').value = btn.dataset.text;
    enviarChat();
  });
});

function renderWizard(index = 0) {
  document.getElementById('wizardContent').innerHTML = wizardSteps[index];
  document.querySelectorAll('.step').forEach(s => s.classList.toggle('active', Number(s.dataset.step) === index));
}
document.querySelectorAll('.step').forEach(step => step.addEventListener('click', () => renderWizard(Number(step.dataset.step))));

function gerarTabelaMesa() {
  const valores = document.getElementById('mesaValores').value.split(',').map(v => Number(v.trim())).filter(v => !Number.isNaN(v));
  const operacao = document.getElementById('mesaOperacao').value;
  const tbody = document.querySelector('#mesaTabela tbody');
  tbody.innerHTML = '';
  let principal = operacao === 'maior' ? valores[0] ?? 0 : 0;
  valores.forEach((valor, i) => {
    let explicacao = '';
    if (operacao === 'soma') {
      principal += valor;
      explicacao = `Soma acumulada recebe o valor anterior mais ${valor}.`;
    } else if (operacao === 'maior') {
      if (i === 0) explicacao = 'Primeiro valor considerado como maior inicial.';
      else if (valor > principal) { principal = valor; explicacao = `${valor} é maior que o maior anterior.`; }
      else explicacao = `${valor} não supera o maior atual.`;
    } else {
      if (valor % 2 === 0) { principal++; explicacao = `${valor} é par, contador aumenta.`; }
      else explicacao = `${valor} é ímpar, contador não muda.`;
    }
    tbody.innerHTML += `<tr><td>${i + 1}</td><td>${valor}</td><td>${principal}</td><td>${explicacao}</td></tr>`;
  });
}
document.getElementById('gerarMesa').addEventListener('click', gerarTabelaMesa);

function analisarCodigo() {
  const codigo = document.getElementById('codigoAluno').value.toLowerCase();
  const resultado = document.getElementById('resultadoAnalise');
  const avisos = [];
  if (codigo.includes('nota1 + nota2 / 2')) avisos.push('Possível erro de precedência: use (nota1 + nota2) / 2 para calcular a média corretamente.');
  if (codigo.includes('se ') && !codigo.includes('senao')) avisos.push('Verifique se o problema exige uma alternativa para quando a condição for falsa. Pode ser necessário usar SENÃO.');
  if (!codigo.includes('var')) avisos.push('Não encontrei a área de declaração de variáveis.');
  if (!codigo.includes('leia')) avisos.push('Não encontrei comando de entrada de dados.');
  if (!codigo.includes('escreva')) avisos.push('Não encontrei comando de saída de dados.');
  resultado.innerHTML = `<h4>Resultado da análise</h4>` +
    (avisos.length ? avisos.map(a => `<div class="erro">⚠️ ${a}</div>`).join('') : '<div class="ok">✅ O pseudocódigo parece coerente para uma análise inicial.</div>') +
    `<h4>Sugestão didática</h4><p>Peça ao aluno para explicar com suas próprias palavras o que cada linha faz. Isso ajuda a identificar erros de lógica.</p>`;
}
document.getElementById('analisarCodigo').addEventListener('click', analisarCodigo);

document.getElementById('btnTheme').addEventListener('click', () => document.body.classList.toggle('dark'));
document.getElementById('btnPrint').addEventListener('click', () => window.print());

renderPrompts();
renderWizard();
gerarTabelaMesa();
analisarCodigo();
