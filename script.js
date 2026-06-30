const slider = document.querySelector('.shop-the-look__slider');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

prevBtn.addEventListener('click', () => {
  slider.scrollBy({ left: -370, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  slider.scrollBy({ left: 370, behavior: 'smooth' });
});