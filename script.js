// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", function () {
  let navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// QUIZ QUESTIONS (CSE Related)
const quizData = [
  { question: "Which data structure uses FIFO (First In, First Out)?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1 },
  { question: "Which of the following is NOT an operating system?", options: ["Linux", "Windows", "Oracle", "macOS"], answer: 2 },
  { question: "What does SQL stand for?", options: ["Structured Query Language","System Query Logic","Simple Question Language","Standard Queue Language"], answer: 0 },
  { question: "Which sorting algorithm has the best average-case time complexity?", options: ["Bubble Sort", "Quick Sort", "Merge Sort", "Selection Sort"], answer: 2 },
  { question: "In computer networks, which protocol is used to send emails?", options: ["HTTP", "SMTP", "FTP", "DNS"], answer: 1 },
];

const quizContainer = document.getElementById("quiz-container");

if (quizContainer) {
  quizData.forEach((q, index) => {
    const qDiv = document.createElement("div");
    qDiv.classList.add("question");
    qDiv.innerHTML = `<h3>${index + 1}. ${q.question}</h3>`;

    const optionsDiv = document.createElement("div");
    optionsDiv.classList.add("options");

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        Array.from(optionsDiv.children).forEach((b) =>
          b.classList.remove("selected")
        );
        btn.classList.add("selected");
        btn.dataset.selected = i;
      });
      optionsDiv.appendChild(btn);
    });

    qDiv.appendChild(optionsDiv);
    quizContainer.appendChild(qDiv);
  });

  // Submit Button Handler
  document.getElementById("submitBtn").addEventListener("click", () => {
    let score = 0;
    document.querySelectorAll(".options").forEach((optDiv, index) => {
      const selected = [...optDiv.children].find((btn) =>
        btn.classList.contains("selected")
      );
      if (selected && parseInt(selected.dataset.selected) === quizData[index].answer) {
        score++;
      }
    });

    // Show result
    const resultBox = document.getElementById("result-box");
    resultBox.style.display = "block";
    resultBox.textContent = `Your Score: ${score} / ${quizData.length}`;

    if (score >= quizData.length / 2) {
      resultBox.className = "pass";
    } else {
      resultBox.className = "fail";
    }
  });
}
