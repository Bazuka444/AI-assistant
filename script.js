// === GLOBAL VARIABLES ===
let username = localStorage.getItem('username') || '';
let darkMode = localStorage.getItem('darkMode') === 'true';
let notes = localStorage.getItem('notes') || '';
let language = localStorage.getItem('language') || 'en';

// === LOGIN LOGIC ===
function login() {
  const input = document.getElementById('username-input').value.trim();
  if (!input) return alert('Please enter your name');
  username = input;
  localStorage.setItem('username', username);
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('dashboard').classList.remove('hidden');
  document.getElementById('welcome-text').textContent = `Welcome, ${username}!`;
  loadNotes();
  applyDarkMode();
  initChat();
  createBoard();
  loadQuiz();
  resetRPS();
  resetMemory();
}

// === DARK MODE ===
function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem('darkMode', darkMode);
  applyDarkMode();
}
function applyDarkMode() {
  if(darkMode) {
    document.body.classList.add('dark-mode');
    document.getElementById('dark-toggle-btn').textContent = '☀️ Light Mode';
  } else {
    document.body.classList.remove('dark-mode');
    document.getElementById('dark-toggle-btn').textContent = '🌙 Dark Mode';
  }
}

// === TAB SWITCHING ===
function switchTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
}
function switchGameTab(gameId) {
  document.querySelectorAll('.game-tab').forEach(tab => tab.classList.remove('active'));
  document.getElementById(gameId).classList.add('active');
}

// === LANGUAGE SELECTION ===
function changeLanguage() {
  language = document.getElementById('language-select').value;
  localStorage.setItem('language', language);
  // Can extend chatbot responses per language
}

// === NOTES WITH LOCALSTORAGE ===
function saveNotes() {
  const notesArea = document.getElementById('notes-area');
  localStorage.setItem('notes', notesArea.value);
  alert('Notes saved!');
}
function loadNotes() {
  document.getElementById('notes-area').value = notes;
}

// === SMART CHATBOT ===
const botTopics = {
  en: [
    {keywords: ['hello', 'hi'], responses: [`Hello ${username}! How can I help you today?`] },
    {keywords: ['code','coding','programming'], responses: ['Keep practicing daily!', 'Check documentation when stuck.', 'Pair programming helps a lot.']},
    {keywords: ['business','startup','entrepreneur'], responses: ['Focus on your value proposition.', 'Network with people in your niche.', 'Validate ideas quickly.']},
    {keywords: ['money','finance','rich','budget'], responses: ['Save at least 10% of your income.', 'Invest in yourself first.', 'Track your expenses.']},
    {keywords: ['love','relationship','girl','boy'], responses: ['Communication is key.', 'Listen more than you speak.', 'Be honest and patient.']},
    {keywords: ['motivate','motivation','quote','inspire'], responses: ['Believe in yourself!', 'Consistency beats talent.', 'Fail fast, learn faster.']},
    {keywords: ['advice','help','suggest'], responses: ['Trust your instincts.', 'Write down pros and cons.', 'Focus on small steps.']}
  ],
  es: [
    {keywords: ['hola','buenos'], responses: [`¡Hola ${username}! ¿Cómo puedo ayudarte hoy?`] },
    {keywords: ['codigo','programacion'], responses: ['Practica todos los días!', 'Consulta la documentación.', 'Programar en parejas ayuda mucho.']},
    {keywords: ['negocio','empresa'], responses: ['Enfócate en tu propuesta de valor.', 'Haz networking.', 'Valida tus ideas rápido.']},
    {keywords: ['dinero','finanzas'], responses: ['Ahorra al menos un 10% de tus ingresos.', 'Invierte en ti mismo primero.', 'Controla tus gastos.']},
    {keywords: ['amor','relacion','novio','novia'], responses: ['La comunicación es clave.', 'Escucha más de lo que hablas.', 'Sé honesto y paciente.']},
    {keywords: ['motivacion','cita'], responses: ['¡Cree en ti mismo!', 'La consistencia vence al talento.', 'Falla rápido, aprende más rápido.']},
    {keywords: ['consejo','ayuda'], responses: ['Confía en tus instintos.', 'Escribe pros y contras.', 'Concéntrate en pequeños pasos.']}
  ],
  fr: [
    {keywords: ['bonjour','salut'], responses: [`Bonjour ${username}! Comment puis-je vous aider?`] },
    {keywords: ['code','programmation'], responses: ['Pratiquez tous les jours!', 'Consultez la documentation.', 'Coder en binôme aide beaucoup.']},
    {keywords: ['business','entreprise'], responses: ['Concentrez-vous sur votre proposition de valeur.', 'Réseautage.', 'Validez rapidement vos idées.']},
    {keywords: ['argent','finance'], responses: ['Économisez au moins 10% de vos revenus.', 'Investissez en vous-même d’abord.', 'Suivez vos dépenses.']},
    {keywords: ['amour','relation'], responses: ['La communication est clé.', 'Écoutez plus que vous ne parlez.', 'Soyez honnête et patient.']},
    {keywords: ['motivation','citation'], responses: ['Croyez en vous!', 'La constance bat le talent.', 'Échouez vite, apprenez plus vite.']},
    {keywords: ['conseil','aide'], responses: ['Faites confiance à votre instinct.', 'Écrivez les pour et contre.', 'Concentrez-vous sur les petites étapes.']}
  ]
};

function initChat() {
  sendMessage = function() {
    const inputEl = document.getElementById('chat-input');
    const msg = inputEl.value.trim();
    if(!msg) return;
    const chatBox = document.getElementById('chat-box');

    // USER MESSAGE
    const userDiv = document.createElement('div');
    userDiv.textContent = `${username}: ${msg}`;
    userDiv.classList.add('user-msg');
    chatBox.appendChild(userDiv);

    // BOT RESPONSE
    const botDiv = document.createElement('div');
    botDiv.classList.add('bot-msg');
    let replied = false;
    const topics = botTopics[language] || botTopics['en'];
    for(let topic of topics){
      if(topic.keywords.some(k => msg.toLowerCase().includes(k))){
        botDiv.textContent = topic.responses[Math.floor(Math.random()*topic.responses.length)];
        replied = true;
        break;
      }
    }
    if(!replied) botDiv.textContent = 'I see... Can you tell me more?';

    chatBox.appendChild(botDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    inputEl.value = '';
  }
}

// === QUIZ ===
const quizData = [
  {question: "What does HTML stand for?", options:["Hyperlinks Text Mark Language","HyperText Markup Language","Home Tool Markup Language"],answer:1},
  {question: "Which language is used to style web pages?", options:["CSS","HTML","Python"],answer:0},
  {question: "Inside which HTML element do we put JavaScript?", options:["<js>","<javascript>","<script>"],answer:2},
  {question: "Which one is a JavaScript framework?", options:["Laravel","React","Django"],answer:1}
];
let currentQ=0, score=0;
function loadQuiz(){
  const q = quizData[currentQ];
  document.getElementById("quiz-result").textContent = "";
  document.getElementById("quiz-question").textContent = `Q${currentQ+1}: ${q.question}`;
  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";
  q.options.forEach((opt,i)=>{
    const li = document.createElement("li");
    li.textContent=opt;
    li.onclick=()=>checkQuizAnswer(i);
    optionsEl.appendChild(li);
  });
}
function checkQuizAnswer(selected){
  const options = document.querySelectorAll("#quiz-options li");
  options.forEach((opt,idx)=>{
    opt.onclick=null;
    if(idx===quizData[currentQ].answer) opt.classList.add("correct");
    else if(idx===selected) opt.classList.add("wrong");
  });
  if(selected===quizData[currentQ].answer) {score++; document.getElementById("quiz-result").textContent="✅ Correct!";}
  else document.getElementById("quiz-result").textContent="❌ Wrong!";
}
function nextQuestion(){
  currentQ++;
  if(currentQ<quizData.length) loadQuiz();
  else {
    document.getElementById("quiz-question").textContent = `Quiz finished!`;
    document.getElementById("quiz-options").innerHTML = "";
    document.getElementById("quiz-result").textContent = `You scored ${score} out of ${quizData.length}!`;
    currentQ=0; score=0;
  }
}

// === TIC TAC TOE ===
const boardEl = document.getElementById('tic-tac-toe-board');
const gameStatus = document.getElementById('game-status');
let board=['','','','','','','','',''], currentPlayer='X', gameActive=true;
function createBoard(){
  boardEl.innerHTML='';
  for(let i=0;i<9;i++){
    const cell=document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index=i;
    cell.addEventListener('click',()=>handleCellClick(i));
    boardEl.appendChild(cell);
  }
}
function handleCellClick(index){
  if(!gameActive||board[index]!=='') return;
  board[index]=currentPlayer;
  updateBoardUI();
  if(checkWin()){gameStatus.textContent=`Player ${currentPlayer} wins! 🎉`; gameActive=false; return;}
  if(board.every(c=>c!=='')){gameStatus.textContent="It's a draw!"; gameActive=false; return;}
  currentPlayer=currentPlayer==='X'?'O':'X';
  gameStatus.textContent=`Player ${currentPlayer}'s turn`;
}
function updateBoardUI(){
  document.querySelectorAll('.cell').forEach(cell=>{
    const idx=cell.dataset.index;
    cell.textContent=board[idx];
  });
}
function checkWin(){
  const winConditions=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  return winConditions.some(c=>{
    const [a,b,c1]=c;
    return board[a]&&board[a]===board[b]&&board[a]===board[c1];
  });
}
function resetGame(){board=['','','','','','','','','']; currentPlayer='X'; gameActive=true; gameStatus.textContent=`Player ${currentPlayer}'s turn`; updateBoardUI();}

// === ROCK PAPER SCISSORS ===
let rpsScore={wins:0,losses:0,draws:0};
function playRPS(choice){
  const moves=['rock','paper','scissors'];
  const comp=moves[Math.floor(Math.random()*3)];
  let result='';
  if(choice===comp) {result="Draw!"; rpsScore.draws++;}
  else if((choice==='rock'&&comp==='scissors')||(choice==='paper'&&comp==='rock')||(choice==='scissors'&&comp==='paper')){result="You win!"; rpsScore.wins++;}
  else{result="You lose!"; rpsScore.losses++;}
  document.getElementById('rps-result').textContent=`Computer chose ${comp}. ${result}`;
  document.getElementById('rps-score').textContent=`Wins: ${rpsScore.wins} | Losses: ${rpsScore.losses} | Draws: ${rpsScore.draws}`;
}
function resetRPS(){rpsScore={wins:0,losses:0,draws:0}; document.getElementById('rps-result').textContent='Choose your move:'; document.getElementById('rps-score').textContent='Wins: 0 | Losses: 0 | Draws: 0';}

// === MEMORY CARD GAME ===
let memoryCards=[], firstCard=null, secondCard=null, lockBoard=false, matches=0;
function resetMemory(){
  const board=document.getElementById('memory-board');
  const status=document.getElementById('memory-status');
  const emojis=['🍎','🍌','🍇','🍉','🍓','🥝'];
  memoryCards=[...emojis,...emojis];
  memoryCards.sort(()=>Math.random()-0.5);
  board.innerHTML='';
  firstCard=null; secondCard=null; lockBoard=false; matches=0;
  memoryCards.forEach((emoji,i)=>{
    const card=document.createElement('div');
    card.classList.add('memory-card');
    card.dataset.emoji=emoji;
    card.textContent='❓';
    card.addEventListener('click',()=>flipCard(card));
    board.appendChild(card);
  });
  status.textContent='Find all pairs!';
}
function flipCard(card){
  if(lockBoard||card===firstCard||card.textContent!== '❓') return;
  card.textContent=card.dataset.emoji;
  if(!firstCard){firstCard=card; return;}
  secondCard=card; lockBoard=true;
  if(firstCard.dataset.emoji===secondCard.dataset.emoji){
    matches++;
    firstCard=null; secondCard=null; lockBoard=false;
    if(matches===6) document.getElementById('memory-status').textContent='🎉 You found all pairs!';
  }else{
    setTimeout(()=>{
      firstCard.textContent='❓';
      secondCard.textContent='❓';
      firstCard=null; secondCard=null; lockBoard=false;
    },1000);
  }
}

// === INITIALIZE ON LOAD ===
window.onload=()=>{
  if(username){document.getElementById('login-screen').classList.add('hidden'); document.getElementById('dashboard').classList.remove('hidden'); document.getElementById('welcome-text').textContent=`Welcome, ${username}!`; loadNotes(); applyDarkMode(); initChat();}
};
