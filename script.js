const cards = document.querySelectorAll(".card");

function showOnScroll(){
  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < triggerBottom){
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);

function toggleMenu(){
  const nav = document.querySelector(".nav");
  nav.classList.toggle("active");
}

// hamburger menü
function toggleMenu(){
  document.querySelector(".nav").classList.toggle("active");
}

// dropdown toggle mobilon
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropdownToggle.addEventListener("click", function(e){
  e.preventDefault(); // ne navigáljon
  dropdownMenu.classList.toggle("active");
});