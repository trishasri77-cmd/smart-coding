// LOADER
window.addEventListener("load", () => {
  document.querySelector(".loader").style.display = "none";
});

// MOBILE MENU
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// TYPING EFFECT
const code = `
function greet() {
  console.log("Welcome to CodeAI 🚀");
}

greet();
`;

let i = 0;

function typingEffect() {
  if (i < code.length) {
    document.getElementById("typing-code").textContent += code.charAt(i);
    i++;
    setTimeout(typingEffect, 40);
  }
}

typingEffect();

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  counter.innerText = '0';

  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const c = +counter.innerText;

    const increment = target / 200;

    if(c < target){
      counter.innerText = `${Math.ceil(c + increment)}`;
      setTimeout(updateCounter, 20);
    } else{
      counter.innerText = target;
    }
  };

  updateCounter();
});

// FAQ
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {

    const answer = question.nextElementSibling;

    answer.style.display =
      answer.style.display === "block" ? "none" : "block";

  });
});

// SCROLL REVEAL
function reveal() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(item => {
    const windowHeight = window.innerHeight;
    const revealTop = item.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();