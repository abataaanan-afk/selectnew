// Hero Slider
const heroTrack = document.querySelector('.hero .slider-track');
const heroSlides = document.querySelectorAll('.hero .slide');
let heroIndex = 0;

function showHeroSlide(index){
 heroTrack.style.transform = `translateX(-${index * 100}%)`;
}

showHeroSlide(heroIndex);

setInterval(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    showHeroSlide(heroIndex);
}, 4000);



// Gallery Slider
const gallerySwiper = new Swiper('.gallery-swiper', {
  slidesPerView: 3,    // 横に3枚表示
  spaceBetween: 10,    // スライド間隔
  loop: true,          // 無限ループ
  freeMode: true,      // スムーズスクロール
  speed: 4000,         // スライド速度（ms）
  autoplay: {
    delay: 0,          // 自動スクロール間隔 0で途切れなし
    disableOnInteraction: false,
  },
});
