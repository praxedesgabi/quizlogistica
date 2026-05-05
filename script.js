const questions = [
  {
    label: "1",
    text: "Classifique: 150 caixas; -5 produtos; 12,5 kg; 3/4 de carga.",
    options: [
      "natural; inteiro; racional; racional",
      "inteiro; natural; racional; inteiro",
      "natural; racional; inteiro; racional",
      "racional; inteiro; natural; natural",
    ],
    answer: 0,
    explanation: "150 e natural; -5 e inteiro; 12,5 e 3/4 sao racionais.",
  },
  {
    label: "2",
    text: "Um estoque tinha 320 produtos. Entraram 80 e sairam 150. Quantos produtos ha agora?",
    options: ["230", "250", "300", "550"],
    answer: 1,
    explanation: "320 + 80 - 150 = 250 produtos.",
  },
  {
    label: "3",
    text: "Uma transportadora recebeu 45, 78 e 32 caixas. Qual e o total?",
    options: ["145 caixas", "150 caixas", "155 caixas", "165 caixas"],
    answer: 2,
    explanation: "45 + 78 + 32 = 155 caixas.",
  },
  {
    label: "4",
    text: "240 produtos serao enviados igualmente para 6 lojas. Quanto cada loja recebe?",
    options: ["34", "36", "40", "46"],
    answer: 2,
    explanation: "240 dividido por 6 = 40 produtos.",
  },
  {
    label: "5",
    text: "Um caminhao suporta 200 caixas e esta com 3/4 da capacidade ocupada. Quantas caixas ha nele?",
    options: ["120", "150", "175", "200"],
    answer: 1,
    explanation: "3/4 de 200 = 150 caixas.",
  },
  {
    label: "6",
    text: "Uma carga pesa 12,75 kg por caixa. Sao 8 caixas. Qual e o peso total?",
    options: ["92 kg", "100 kg", "102 kg", "108 kg"],
    answer: 2,
    explanation: "12,75 x 8 = 102 kg.",
  },
  {
    label: "7",
    text: "Um caminhao esta com 1/2 da carga ocupada. Qual e a forma decimal e a porcentagem?",
    options: ["0,25 e 25%", "0,5 e 50%", "1,2 e 120%", "2 e 200%"],
    answer: 1,
    explanation: "1/2 = 0,5 = 50%.",
  },
  {
    label: "8",
    text: "50 pallets serao divididos entre 4 setores. Quanto cada setor recebe? O resultado e exato ou dizima?",
    options: ["12 e exato", "12,5 e decimal exato", "12,333... e dizima", "13 e sobra 2"],
    answer: 1,
    explanation: "50 dividido por 4 = 12,5, um decimal exato.",
  },
  {
    label: "9",
    text: "100 caixas precisam ser distribuidas igualmente em 3 caminhoes. Como resolver na pratica?",
    options: [
      "33,33 caixas em cada caminhao",
      "34, 33 e 33 caixas",
      "30, 30 e 30 caixas",
      "50, 25 e 25 caixas",
    ],
    answer: 1,
    explanation: "100/3 gera dizima. Como caixas inteiras, uma solucao e 34, 33 e 33.",
  },
  {
    label: "10",
    text: "75 produtos serao enviados para 6 lojas. Quanto cada loja recebe? E exato ou dizima?",
    options: ["12,5 e exato", "12,333... e dizima", "13 e exato", "11,5 e exato"],
    answer: 0,
    explanation: "75 dividido por 6 = 12,5, decimal exato.",
  },
  {
    label: "11",
    text: "Uma rota leva 10 horas para 3 motoristas revezarem igualmente. Quanto tempo cada motorista dirige?",
    options: ["3 horas", "3 horas e 20 minutos", "3 horas e 30 minutos", "4 horas"],
    answer: 1,
    explanation: "10 horas dividido por 3 = 3,333... h = 3 h 20 min.",
  },
  {
    label: "12",
    text: "Uma carga pesa 8,666 kg. Arredonde para 2 casas decimais.",
    options: ["8,66 kg", "8,67 kg", "8,70 kg", "9,00 kg"],
    answer: 1,
    explanation: "A terceira casa decimal e 6, entao 8,666 vira 8,67.",
  },
  {
    label: "13",
    text: "Um produto ocupa 3,245 m³. Arredonde para 1 casa decimal.",
    options: ["3,1 m³", "3,2 m³", "3,3 m³", "3,24 m³"],
    answer: 1,
    explanation: "Para uma casa decimal, olhamos a segunda casa: 4 nao arredonda para cima.",
  },
  {
    label: "14",
    text: "Um caminhao consumiu 56,789 litros de combustivel. Arredondando para 2 casas decimais, fica:",
    options: ["56,78 L", "56,79 L", "56,80 L", "57,00 L"],
    answer: 1,
    explanation: "A terceira casa decimal e 9, entao 56,789 vira 56,79.",
  },
  {
    label: "15",
    text: "33,33 + 33,33 + 33,33 = 99,99. O que fazer para corrigir a divisao de 100 caixas?",
    options: [
      "Tirar 0,01 de uma parte",
      "Adicionar 0,01 a uma das partes",
      "Ignorar a diferenca",
      "Somar 1 caixa a cada parte",
    ],
    answer: 1,
    explanation: "Uma parte pode ficar 33,34 e as outras 33,33 para fechar 100,00.",
  },
  {
    label: "16",
    text: "Divida 137 caixas entre 4 caminhoes sem faltar nem sobrar caixas.",
    options: ["34,25 caixas para cada", "35, 34, 34 e 34", "36, 34, 34 e 33", "33, 33, 33 e 33"],
    answer: 1,
    explanation: "137/4 = 34,25; na pratica, um caminhao recebe 35 e tres recebem 34.",
  },
  {
    label: "16b",
    text: "250 produtos serao distribuidos em 7 lojas. Como lidar com o resto?",
    options: [
      "35 produtos para cada loja e sobram 5",
      "36 produtos para 5 lojas e 35 para 2 lojas",
      "37 produtos para todas as lojas",
      "34 produtos para 5 lojas e 40 para 2 lojas",
    ],
    answer: 1,
    explanation: "250 = 5 x 36 + 2 x 35. Assim nada sobra.",
  },
  {
    label: "17",
    text: "Um galpao suporta 500 caixas e esta com 2/5 ocupado. Quantas caixas estao armazenadas?",
    options: ["100", "150", "200", "250"],
    answer: 2,
    explanation: "2/5 de 500 = 200 caixas.",
  },
  {
    label: "19",
    text: "Um caminhao transporta 12,5 kg de um produto e 8,75 kg de outro. Qual e o peso total?",
    options: ["20,75 kg", "21,25 kg", "21,75 kg", "22,25 kg"],
    answer: 1,
    explanation: "12,5 + 8,75 = 21,25 kg.",
  },
  {
    label: "20",
    text: "480 produtos devem ser distribuidos igualmente para 5 lojas, sem sobrar produto. Qual e a solucao?",
    options: ["95 por loja e sobram 5", "96 por loja", "97 por loja", "100 por loja e faltam 20"],
    answer: 1,
    explanation: "480 dividido por 5 = 96 produtos por loja.",
  },
  {
    label: "21",
    text: "Classifique: 0,5; 0,333...; 0,1666...",
    options: [
      "exato; dizima; dizima",
      "dizima; exato; dizima",
      "exato; exato; dizima",
      "dizima; dizima; exato",
    ],
    answer: 0,
    explanation: "0,5 e decimal exato; 0,333... e 0,1666... sao dizimas periodicas.",
  },
  {
    label: "22",
    text: "Transforme em fracao: 0,333...; 0,666...; 0,111...",
    options: ["1/3; 2/3; 1/9", "3/10; 6/10; 1/10", "1/2; 2/3; 1/3", "3/9; 6/9; 1/3"],
    answer: 0,
    explanation: "As geratrizes sao 1/3, 2/3 e 1/9.",
  },
  {
    label: "23",
    text: "Transforme em fracao: 0,1666... e 0,2333...",
    options: ["1/6 e 7/30", "1/5 e 2/3", "1/9 e 7/10", "1/6 e 23/100"],
    answer: 0,
    explanation: "0,1666... = 1/6 e 0,2333... = 7/30.",
  },
  {
    label: "24",
    text: "Um caminhao transporta 1/3 da carga total. Escreva em decimal e volte para a fracao geratriz.",
    options: ["0,3 e 3/10", "0,333... e 1/3", "0,13 e 13/100", "0,5 e 1/2"],
    answer: 1,
    explanation: "1/3 = 0,333...; a fracao geratriz continua sendo 1/3.",
  },
  {
    label: "25",
    text: "30 caixas divididas em 3 caminhoes. Resultado em decimal, dizima e fracao:",
    options: [
      "10,0; nao ha dizima; 10/1",
      "0,333...; ha dizima; 1/3",
      "9,999...; ha dizima; 9/9",
      "3,0; nao ha dizima; 3/1",
    ],
    answer: 0,
    explanation: "30 dividido por 3 = 10,0. Nao aparece dizima nessa divisao.",
  },
  {
    label: "26",
    text: "Uma empresa distribui cargas em 6 partes iguais. Qual fracao representa cada parte e qual decimal corresponde?",
    options: ["1/6 e 0,1666...", "1/3 e 0,333...", "6/1 e 6,0", "1/5 e 0,2"],
    answer: 0,
    explanation: "Cada parte e 1/6, que em decimal e 0,1666...",
  },
  {
    label: "27",
    text: "Um sistema registrou 0,333 kg por item, vindo de uma divisao exata. Qual e a fracao real e por que ela pode ser melhor?",
    options: [
      "1/3, porque evita erro de arredondamento",
      "333/1000, porque e sempre exata",
      "3/10, porque e mais simples",
      "1/2, porque arredonda para metade",
    ],
    answer: 0,
    explanation: "A fracao real e 1/3; usar fracao preserva a quantidade exata.",
  },
  {
    label: "28",
    text: "Um produto ocupa 0,1666... do espaco do armazem. Qual fracao representa isso e quantos produtos cabem no total?",
    options: ["1/5 e 5 produtos", "1/6 e 6 produtos", "1/8 e 8 produtos", "2/6 e 3 produtos"],
    answer: 1,
    explanation: "0,1666... = 1/6. Se cada produto ocupa 1/6, cabem 6 produtos.",
  },
  {
    label: "29",
    text: "Cada parte corresponde a 0,125. E dizima? Transforme em fracao.",
    options: ["Sim, 1/8", "Nao, 1/8", "Nao, 125/10", "Sim, 1/125"],
    answer: 1,
    explanation: "0,125 e decimal exato e equivale a 125/1000 = 1/8.",
  },
  {
    label: "30",
    text: "Cada caminhao leva 0,142857... da carga. Encontre a fracao.",
    options: ["1/5", "1/6", "1/7", "1/8"],
    answer: 2,
    explanation: "0,142857... e a dizima periodica de 1/7.",
  },
];

const teamOptions = [
  { name: "Frota Express", color: "#ffb020" },
  { name: "Rota Azul", color: "#2f80ed" },
  { name: "Carga Verde", color: "#27ae60" },
  { name: "Armazem 10", color: "#eb5757" },
  { name: "Pallet Pro", color: "#9b51e0" },
  { name: "Docas Norte", color: "#00a6a6" },
];

const startScreen = document.querySelector("#startScreen");
const setupScreen = document.querySelector("#setupScreen");
const quizScreen = document.querySelector("#quizScreen");
const startButton = document.querySelector("#startButton");
const playButton = document.querySelector("#playButton");
const teamPicker = document.querySelector("#teamPicker");
const scoreboard = document.querySelector("#scoreboard");
const turnPill = document.querySelector("#turnPill");
const questionNumber = document.querySelector("#questionNumber");
const questionCount = document.querySelector("#questionCount");
const questionText = document.querySelector("#questionText");
const optionsElement = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const progressBar = document.querySelector("#progressBar");
const resultPanel = document.querySelector("#resultPanel");
const resultTitle = document.querySelector("#resultTitle");
const tryAgainButton = document.querySelector("#tryAgainButton");
const reviewButton = document.querySelector("#reviewButton");
const review = document.querySelector("#review");
const podium = document.querySelector("#podium");

let currentQuestion = 0;
let answers = [];
let teams = [];
let currentTeam = 0;

function renderTeamPicker() {
  teamPicker.innerHTML = "";

  teamOptions.forEach((team, index) => {
    const label = document.createElement("label");
    label.className = "team-toggle";
    label.innerHTML = `
      <input type="checkbox" value="${index}" ${index < 2 ? "checked" : ""} />
      <span class="team-name">
        <span class="team-dot" style="background:${team.color}"></span>
        ${team.name}
      </span>
    `;
    teamPicker.appendChild(label);
  });
}

function selectedTeams() {
  return [...teamPicker.querySelectorAll("input:checked")].map((input) => ({
    ...teamOptions[Number(input.value)],
    score: 0,
  }));
}

function startSetup() {
  startScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
}

function startGame() {
  const chosenTeams = selectedTeams();
  teams = chosenTeams.length >= 2 ? chosenTeams : teamOptions.slice(0, 2).map((team) => ({ ...team, score: 0 }));
  currentQuestion = 0;
  currentTeam = 0;
  answers = [];
  setupScreen.classList.add("hidden");
  resultPanel.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderScoreboard();
  renderQuestion();
}

function activeTeam() {
  return teams[currentTeam % teams.length];
}

function renderScoreboard() {
  scoreboard.innerHTML = "<h2>PLACAR</h2>";

  teams.forEach((team, index) => {
    const row = document.createElement("article");
    row.className = `score-row${index === currentTeam ? " active" : ""}`;
    row.innerHTML = `
      <span class="team-name">
        <span class="team-dot" style="background:${team.color}"></span>
        ${team.name}
      </span>
      <span class="team-score">${team.score}</span>
      <div class="score-controls">
        <button type="button" data-team="${index}" data-points="-10">-10</button>
        <button type="button" data-team="${index}" data-points="10">+10</button>
      </div>
    `;
    scoreboard.appendChild(row);
  });

  scoreboard.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const teamIndex = Number(button.dataset.team);
      const points = Number(button.dataset.points);
      teams[teamIndex].score = Math.max(0, teams[teamIndex].score + points);
      renderScoreboard();
    });
  });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const team = activeTeam();

  questionNumber.textContent = `Questao ${question.label}`;
  questionCount.textContent = `${currentQuestion + 1} de ${questions.length}`;
  turnPill.textContent = `Vez do time ${team.name}`;
  turnPill.style.background = team.color;
  questionText.textContent = question.text;
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "Finalizar" : "Proxima";
  optionsElement.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

function selectAnswer(selectedIndex) {
  const question = questions[currentQuestion];
  const optionButtons = [...document.querySelectorAll(".option")];
  const isCorrect = selectedIndex === question.answer;
  const team = activeTeam();

  optionButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    if (index === selectedIndex && !isCorrect) button.classList.add("wrong");
  });

  if (isCorrect) {
    team.score += 10;
  }

  answers[currentQuestion] = {
    selected: selectedIndex,
    correct: question.answer,
    isCorrect,
    team: team.name,
  };

  feedback.innerHTML = isCorrect
    ? `<strong>${team.name} marcou 10 pontos.</strong> ${question.explanation}`
    : `<strong>${team.name} nao pontuou.</strong> Resposta correta: ${question.options[question.answer]}. ${question.explanation}`;

  renderScoreboard();
  nextButton.disabled = false;
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultPanel.classList.remove("hidden");
  const ranking = [...teams].sort((a, b) => b.score - a.score);
  const topScore = ranking[0]?.score ?? 0;
  const winners = ranking.filter((team) => team.score === topScore).map((team) => team.name);

  resultTitle.textContent = winners.length > 1 ? "Empate!" : `${winners[0]} venceu!`;
  podium.innerHTML = "";

  ranking.forEach((team, index) => {
    const card = document.createElement("article");
    card.className = "podium-card";
    card.innerHTML = `
      <span>${index + 1}º ${team.name}</span>
      <span>${team.score} pts</span>
    `;
    podium.appendChild(card);
  });
}

function renderReview() {
  review.innerHTML = "";
  questions.forEach((question, index) => {
    const item = document.createElement("article");
    item.className = "review-item";
    const answer = answers[index];
    const selectedText = answer ? question.options[answer.selected] : "Sem resposta";

    item.innerHTML = `
      <h3>Questao ${question.label}</h3>
      <p><strong>Time:</strong> ${answer ? answer.team : "Sem time"}</p>
      <p><strong>Sua resposta:</strong> ${selectedText}</p>
      <p><strong>Correta:</strong> ${question.options[question.answer]}</p>
      <p>${question.explanation}</p>
    `;

    review.appendChild(item);
  });
}

function restartQuiz() {
  currentQuestion = 0;
  currentTeam = 0;
  answers = [];
  teams = [];
  resultPanel.classList.add("hidden");
  review.classList.add("hidden");
  startScreen.classList.remove("hidden");
  setupScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  reviewButton.textContent = "Ver revisao";
  renderTeamPicker();
}

nextButton.addEventListener("click", () => {
  currentQuestion += 1;
  currentTeam = (currentTeam + 1) % teams.length;

  if (currentQuestion >= questions.length) {
    showResults();
    return;
  }

  renderQuestion();
});

startButton.addEventListener("click", startSetup);
playButton.addEventListener("click", startGame);
restartButton.addEventListener("click", restartQuiz);
tryAgainButton.addEventListener("click", restartQuiz);
reviewButton.addEventListener("click", () => {
  renderReview();
  review.classList.toggle("hidden");
  reviewButton.textContent = review.classList.contains("hidden") ? "Ver revisao" : "Ocultar revisao";
});

renderTeamPicker();
