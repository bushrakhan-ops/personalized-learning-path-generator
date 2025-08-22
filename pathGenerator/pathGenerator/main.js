document.addEventListener("DOMContentLoaded", () => {
  // Alert on form submit
  const form = document.getElementById("quizForm");
  if (form) {
    form.addEventListener("submit", () => {
      alert("Generating your personalized learning path... 🚀");
    });
  }

  // Dark Mode Toggle
  const darkBtn = document.getElementById("darkModeBtn");
  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      darkBtn.textContent = document.body.classList.contains("dark")
        ? "☀ Light Mode"
        : "🌙 Dark Mode";
    });
  }

  // Progress Bar (only in results page)
  const steps = document.querySelectorAll(".roadmap-step");
  const progress = document.getElementById("progress");
  if (steps.length && progress) {
    let completed = 0;
    steps.forEach(step => {
      step.addEventListener("click", () => {
        step.classList.toggle("done");
        completed = document.querySelectorAll(".done").length;
        progress.style.width = (completed / steps.length) * 100 + "%";
      });
    });
  }
});
 function openlogin()
 {
    window.location.href="login.html";
 } 
 //createAccount//
 
  function goToHome1(){
      let name= document.getElementById("username").value;
      alert(name + " log in Successfully")
      window.location.href="home.html";
  }
    function goToHome()
    {
        window.location.href="home.html";
    }
  function goToQuiz()
  {
    window.location.href="quizzes.html";
  }
  function goToResource()
  {
    window.location.href="resources.html";
  }
  function goToai()
  {
    window.location.href="ALsuggestion.html";
  }
  function goToRoadmap()
  {
    window.location.href="Roadmap.html";
  }
  function oncreate()
  {
    window.location.href="createAccount.html";
  }