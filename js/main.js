// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if(navToggle){
  navToggle.addEventListener('click', () => {
    mainNav.style.display = (mainNav.style.display === 'flex') ? 'none' : 'flex';
  });
}

// Update copyright years
document.querySelectorAll('[id^="year"]').forEach(el => el.textContent = new Date().getFullYear());

// Hero slideshow
(function heroSlideshow(){
  const slides = document.querySelectorAll('.hero-slideshow img');
  if(!slides.length) return;
  let idx = 0;
  setInterval(() => {
    slides[idx].style.opacity = '0';
    idx = (idx + 1) % slides.length;
    slides[idx].style.opacity = '1';
  }, 6000);
})();

// Menu filter
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const menuItems = Array.from(document.querySelectorAll('.menu-card'));
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    menuItems.forEach(item => {
      item.style.display = (filter==='all'||item.dataset.category===filter)?'flex':'none';
    });
  });
});

// Gallery lightbox
const thumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
let lbIndex = 0;
let galleryImgs = [];

if(thumbs.length){
  galleryImgs = thumbs.map(t => t.dataset.src || t.src);
  thumbs.forEach((t,i) => {
    t.addEventListener('click', () => {
      lbIndex = i;
      openLightbox(galleryImgs[lbIndex]);
    });
  });
}
function openLightbox(src){lightbox.style.display='flex';lbImage.src=src;}
function closeLightbox(){lightbox.style.display='none';lbImage.src='';}
function nextLightbox(){lbIndex=(lbIndex+1)%galleryImgs.length;lbImage.src=galleryImgs[lbIndex];}
function prevLightbox(){lbIndex=(lbIndex-1+galleryImgs.length)%galleryImgs.length;lbImage.src=galleryImgs[lbIndex];}
lbClose?.addEventListener('click',closeLightbox);
lbNext?.addEventListener('click',nextLightbox);
lbPrev?.addEventListener('click',prevLightbox);
lightbox?.addEventListener('click',(e)=>{if(e.target===lightbox)closeLightbox();});

// Moments auto-scroll
const momentSlides = document.querySelector('.moment-slideshow .slides');
if(momentSlides){
  let scrollAmount = 0;
  const slideSpeed = 1;
  const slideInterval = 20;
  setInterval(()=>{
    scrollAmount += slideSpeed;
    if(scrollAmount >= momentSlides.scrollWidth - momentSlides.clientWidth) scrollAmount = 0;
    momentSlides.style.transform = `translateX(-${scrollAmount}px)`;
  },slideInterval);
}
