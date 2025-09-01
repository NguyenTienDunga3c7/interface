// load speed
document.querySelectorAll("a.nav-link, .btn-book").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    let target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

let slideIndex = 0;
let slidesWrapper = document.querySelector(".slides-wrapper");
let dots = document.getElementsByClassName("dot");
let totalSlides = document.getElementsByClassName("testimonial").length;

function showSlide(index) {
  if (index >= totalSlides) slideIndex = 0;
  else if (index < 0) slideIndex = totalSlides - 1;
  else slideIndex = index;

  // dịch chuyển wrapper sang trái
  slidesWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;

  // cập nhật dot
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[slideIndex].classList.add("active");
}
// event tab UI menu

// focus
// document.getElementById("bookBtn").addEventListener("click", function () {
//   document.getElementById("name").focus(); // tự động focus vào ô "Your Name"
// });
// gallery
let currentIndex = 0;
const track = document.getElementById("track");
const totalItems = track.children.length;
const visibleItems = 5;

function moveSlide(direction) {
  const itemWidth = track.children[0].offsetWidth + 3; // image width + margin
  currentIndex += direction;

  if (currentIndex < 0) currentIndex = 0;
  if (currentIndex > totalItems - visibleItems) currentIndex = 0; // Quay về đầu

  const offset = -currentIndex * itemWidth;
  track.style.transform = `translateX(${offset}px)`;
}

// 👉 Tự động chuyển slide mỗi 4 giây
setInterval(() => {
  moveSlide(1);
}, 4000);
//
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
window.onscroll = function () {
  const btn = document.getElementById("scrollBtn");
  if (
    document.body.scrollTop > 100 ||
    document.documentElement.scrollTop > 100
  ) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};
function currentSlide(n) {
  showSlide(n);
}

function autoSlide() {
  showSlide(slideIndex + 1);
}

setInterval(autoSlide, 4000); // đổi slide mỗi 4s
showSlide(slideIndex); // hiển thị slide đầu tiên khi load
