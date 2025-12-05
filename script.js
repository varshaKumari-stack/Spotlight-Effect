let video = document.querySelector("video");
let box = document.querySelector(".box");
 
addEventListener("mousemove", function (e) {
  box.style.setProperty("--x", e.clientX + "px");
  box.style.setProperty("--y", e.clientY + "px");
let spot = 0;
  if (!spot) video.play();
  spot = 1;
});

video.addEventListener("mouseleave", function (e) {
  box.style.setProperty("--x", "-200px");
  box.style.setProperty("--y", "-200px");
  video.pause();
  spot = 0;
});
