const navElement = document.querySelector('#theNav');
const btnElement = document.querySelector('#theBtn');
const year = new Date().getFullYear();

btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open');
    btnElement.classList.toggle('open');
});

const parentItems = document.querySelectorAll('.parent > a');

parentItems.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
    });
});

const swiper = new Swiper('.swiper', {
    loop: true,
    effect: 'slide',
    speed: 1000,
    pagination: {
        el: '.swiper-pagination',
    },
    autoplay: {
        delay: 4000,
    },
});

document.querySelector("#year").textContent = year;