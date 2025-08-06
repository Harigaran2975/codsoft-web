let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
let currentUser = localStorage.getItem("loggedInUser");
let currentQuiz = null;

window.onload = () => {
  if (currentUser) {
    document.getElementById("user-name").innerText = currentUser;
    showHome();
  } else {
    showLogin();
  }
};

// -------- AUTHENTICATION --------
function showLogin() {
  hideAll();
  document.getElementById("login-section").classList.remove("hidden");
}

function showRegister() {
  hideAll();
  document.getElementById("register-section").classList.remove("hidden");
}

function register() {
  const u = document.getElementById("register-username").value;
  const p = document.getElementById("register-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[u]) return alert("Username already exists!");

  users[u] = p;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! Please login.");
  showLogin();
}

function login() {
  const u = document.getElementById("login-username").value;
  const p = document.getElementById("login-password").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[u] && users[u] === p) {
    currentUser = u;
    localStorage.setItem("loggedInUser", u);
    document.getElementById("user-name").innerText = u;
    showHome();
  } else {
    alert("Invalid username or password.");
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem("loggedInUser");
  showLogin();
}

// -------- HOME & NAVIGATION --------
function showHome() {
  hideAll();
  document.getElementById("home").classList.remove("hidden");
}

function goHome() {
  showHome();
}

function hideAll() {
  document.querySelectorAll("section").forEach(s => s.classList.add("hidden"));
}

// -------- QUIZ CREATION --------
function showCreate() {
  hideAll();
  document.getElementById("create-section").classList.remove("hidden");
  document.getElementById("questions-container").innerHTML = '';
  document.getElementById("quiz-title").value = '';
}

function addQuestion() {
  const container = document.getElementById("questions-container");
  const index = container.children.length;
  const questionHTML = `
    <div class="question-block">
      <input placeholder="Question" id="q${index}" />
      <input placeholder="Option A" id="q${index}o0" />
      <input placeholder="Option B" id="q${index}o1" />
      <input placeholder="Option C" id="q${index}o2" />
      <input placeholder="Option D" id="q${index}o3" />
      <input placeholder="Correct Option (0-3)" id="q${index}correct" />
    </div><hr/>
  `;
  container.insertAdjacentHTML('beforeend', questionHTML);
}

function saveQuiz() {
  const title = document.getElementById("quiz-title").value;
  const questionBlocks = document.querySelectorAll(".question-block");

  const questions = [];
  questionBlocks.forEach((block, index) => {
    const question = document.getElementById(`q${index}`).value;
    const options = [
      document.getElementById(`q${index}o0`).value,
      document.getElementById(`q${index}o1`).value,
      document.getElementById(`q${index}o2`).value,
      document.getElementById(`q${index}o3`).value
    ];
    const correct = parseInt(document.getElementById(`q${index}correct`).value);
    questions.push({ question, options, correctAnswer: correct });
  });

  quizzes.push({ title, questions, creator: currentUser });
  localStorage.setItem("quizzes", JSON.stringify(quizzes));
  alert("Quiz saved!");
  showHome();
}

// -------- QUIZ LISTING & TAKING --------
function showList() {
  hideAll();
  document.getElementById("list-section").classList.remove("hidden");
  const list = document.getElementById("quiz-list");
  list.innerHTML = '';
  quizzes.forEach((quiz, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<button onclick="takeQuiz(${index})">${quiz.title} (by ${quiz.creator})</button>`;
    list.appendChild(li);
  });
}

function takeQuiz(index) {
  currentQuiz = quizzes[index];
  hideAll();
  document.getElementById("quiz-section").classList.remove("hidden");

  document.getElementById("quiz-title-display").innerText = currentQuiz.title;
  const container = document.getElementById("quiz-questions");
  container.innerHTML = '';
  currentQuiz.questions.forEach((q, i) => {
    let html = `<p>${q.question}</p>`;
    q.options.forEach((opt, j) => {
      html += `<label><input type="radio" name="q${i}" value="${j}" required /> ${opt}</label><br/>`;
    });
    container.innerHTML += html + "<br/>";
  });
}

function submitQuiz() {
  let score = 0;
  currentQuiz.questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && parseInt(selected.value) === q.correctAnswer) {
      score++;
    }
  });

  hideAll();
  document.getElementById("result-section").classList.remove("hidden");
  document.getElementById("result-score").innerText = `You scored ${score} out of ${currentQuiz.questions.length}`;
}
