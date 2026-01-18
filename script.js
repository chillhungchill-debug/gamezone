const images = [
  "images/hd.jpg",
  "images/js.jpg",
  "images/h.jpg",
  "images/2014.jpg",
];

let index = 0;
const slider = document.getElementById("slider-img");

setInterval(() => {
  index = (index + 1) % images.length;
  slider.src = images[index];
}, 3000);

