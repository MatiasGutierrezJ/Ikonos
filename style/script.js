const track = document.getElementById("track");

const btnPrev = document.querySelector(".btn-carrusel.prev");
const btnNext = document.querySelector(".btn-carrusel.next");

btnPrev.onclick = () => {
    track.scrollLeft -= 220;
};

btnNext.onclick = () => {
    track.scrollLeft += 220;
};

const burger = document.querySelector('.burger-menu');
const nav = document.querySelector('.main-nav');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});