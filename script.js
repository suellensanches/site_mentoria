const $ = (selector) => document.querySelector(selector);
 
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
 
// Menu responsivo
menuToggle?.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
 
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute(
    "aria-label",
    opened ? "Fechar menu" : "Abrir menu"
  );
 
  menuToggle.textContent = opened ? "×" : "☰";
});
 
// Fecha o menu ao selecionar uma seção
mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
 
    menuToggle?.setAttribute("aria-expanded", "false");
 
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Abrir menu");
    }
  });
});
 
// Atualiza o ano automaticamente no rodapé
const yearElement = $("#year");
 
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
 
// QUIZ FIRST
const quizQuestions = [
  {
    question: "O que a FIRST busca incentivar?",
    answers: [
      "Somente vencer competições",
      "Aprendizagem, inovação e trabalho em equipe",
      "Apenas programação"
    ],
    correct: 1,
    explanation:
      "Isso mesmo! A experiência FIRST valoriza aprendizagem, inovação, inclusão e colaboração."
  },
  {
    question: "O que significa Gracious Professionalism?",
    answers: [
      "Competir sem ajudar ninguém",
      "Agir com respeito, integridade e colaboração",
      "Evitar desafios"
    ],
    correct: 1,
    explanation:
      "Correto! É competir com respeito e ajudar outras pessoas a terem sucesso."
  },
  {
    question: "O que é importante no desenvolvimento de um robô?",
    answers: [
      "Planejar, construir, testar e melhorar",
      "Pular os testes",
      "Trabalhar sem comunicação"
    ],
    correct: 0,
    explanation:
      "Perfeito! Um bom processo envolve planejamento, testes e melhoria contínua."
  }
];
 
let currentQuestion = 0;
let score = 0;
 
function showQuestion() {
  const area = $("#quizArea");
  const item = quizQuestions[currentQuestion];
 
  if (!area || !item) return;
 
  area.replaceChildren();
 
  const heading = document.createElement("strong");
 
  heading.textContent =
    `Pergunta ${currentQuestion + 1}/${quizQuestions.length}: ${item.question}`;
 
  area.append(heading);
 
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
 
    button.type = "button";
    button.textContent = answer;
 
    button.addEventListener("click", () => {
      const correct = index === item.correct;
 
      if (correct) score++;
 
      const feedback = document.createElement("p");
 
      feedback.textContent =
        `${correct ? "✓ Correto! " : "Não foi dessa vez. "}${item.explanation}`;
 
      area.replaceChildren(heading, feedback);
 
      const next = document.createElement("button");
 
      next.type = "button";
 
      next.textContent =
        currentQuestion === quizQuestions.length - 1
          ? "Ver resultado"
          : "Próxima pergunta";
 
      next.addEventListener("click", () => {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
          showQuestion();
        } else {
          area.textContent =
            `Você acertou ${score} de ${quizQuestions.length} perguntas. Obrigado por participar!`;
 
          const restart = document.createElement("button");
 
          restart.type = "button";
          restart.textContent = "Refazer quiz";
          restart.addEventListener("click", resetQuiz);
 
          area.append(restart);
        }
      });
 
      area.append(next);
    });
 
    area.append(button);
  });
}
 
function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  showQuestion();
}
 
$("#startQuiz")?.addEventListener("click", resetQuiz);
 
// SIMULADOR DE CONVERSA COM PATROCINADORES
const sponsorScenarios = [
  "Uma empresa pergunta qual será o retorno de apoiar a equipe. Explique como a parceria pode gerar impacto educacional e visibilidade.",
  "Um possível patrocinador diz que não conhece a FIRST. Apresente o programa em até 30 segundos.",
  "Uma empresa pode doar materiais, mas não dinheiro. Pense em como explicar necessidades técnicas e formas de parceria.",
  "O patrocinador quer saber como sua contribuição será utilizada. Prepare uma resposta clara, objetiva e transparente."
];
 
// SIMULADOR DE SITUAÇÕES DE COMPETIÇÃO
const competitionScenarios = [
  "Durante a partida, o robô apresenta uma falha inesperada. Como sua equipe organiza a comunicação e decide os próximos passos?",
  "Uma equipe adversária está com dificuldade técnica. Como vocês podem ajudar sem comprometer as regras da competição?",
  "O tempo de preparação está acabando e há duas melhorias possíveis. Como priorizar com segurança?",
  "Após uma partida difícil, a equipe identifica um erro. Como transformar o resultado em aprendizado para a próxima rodada?"
];
 
// Seleciona um cenário aleatório
function chooseRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}
 
// Botão de treinamento com patrocinadores
$("#sponsorPrompt")?.addEventListener("click", () => {
  const scenario = $("#sponsorScenario");
 
  if (scenario) {
    scenario.textContent = chooseRandom(sponsorScenarios);
  }
});
 
// Botão de treinamento para competições
$("#competitionPrompt")?.addEventListener("click", () => {
  const scenario = $("#competitionScenario");
 
  if (scenario) {
    scenario.textContent = chooseRandom(competitionScenarios);
  }
});