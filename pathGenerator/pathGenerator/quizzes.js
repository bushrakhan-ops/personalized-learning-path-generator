document.getElementById("quizForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const answers = {
    q1: "a",
    q2: "b",
    q3: "a"
  };

  let score = 0;
  let total = Object.keys(answers).length;

  for (let key in answers) {
    const selected = document.querySelector(`input[name="${key}"]:checked`);
    if (selected && selected.value === answers[key]) {
      score++;
    }
  }

  const result = document.getElementById("result");
  result.textContent = `You scored ${score} out of ${total}`;
});



