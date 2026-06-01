// ===============================
// TYPEWRITER EFFECT
// ===============================

const text =
"Happy Married Life Sridharan ❤️ Swathi";

let index = 0;

function typeWriter(){

if(index < text.length){

document.getElementById("typing").innerHTML +=
text.charAt(index);

index++;

setTimeout(typeWriter,100);

}

}

typeWriter();

// ===============================
// COUNTDOWN TIMER
// ===============================

const weddingDate =
new Date("June 4, 2026 00:00:00");

setInterval(()=>{

const now = new Date();

const gap = weddingDate - now;

const days =
Math.floor(gap/(1000*60*60*24));

const hours =
Math.floor(
(gap%(1000*60*60*24))/
(1000*60*60)
);

const minutes =
Math.floor(
(gap%(1000*60*60))/
(1000*60)
);

const seconds =
Math.floor(
(gap%(1000*60))/
1000
);

document.getElementById("countdown").innerHTML =
`${days} Days ${hours} Hrs ${minutes} Min ${seconds} Sec`;

},1000);

// ===============================
// AUTO IMAGE SLIDER
// ===============================

const images = [
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg",
"photo7.jpg"
];

let current = 0;

setInterval(()=>{

current++;

if(current >= images.length){
current = 0;
}

const slide =
document.getElementById("slide");

if(slide){
slide.src = images[current];
}

},3000);

// ===============================
// GALLERY POPUP
// ===============================

function openImg(src){

document.getElementById("popup")
.style.display = "flex";

document.getElementById("popupImg")
.src = src;

}

function closeImg(){

document.getElementById("popup")
.style.display = "none";

}

// ===============================
// ESC CLOSE POPUP
// ===============================

document.addEventListener("keydown",(e)=>{

if(e.key === "Escape"){
closeImg();
}

});

// ===============================
// DARK MODE
// ===============================

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML = "☀️";

}else{

themeBtn.innerHTML = "🌙";

}

});

// ===============================
// MUSIC CONTROL
// ===============================

const music =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

let musicPlaying = false;

musicBtn.addEventListener("click",()=>{

if(musicPlaying){

music.pause();

musicBtn.innerHTML = "🎵";

}else{

music.play();

musicBtn.innerHTML = "⏸";

}

musicPlaying = !musicPlaying;

});

// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 400){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});


// ===============================
// FIREWORKS ON LOAD
// ===============================

window.addEventListener("load",()=>{

setTimeout(()=>{

createFireworks();

},1000);

});

// ===============================
// FINAL SURPRISE
// ===============================

function finalSurprise(){

createFireworks();

setTimeout(()=>{

alert(
"💖 Happy Married Life 💖\n\nSridharan ❤️ Swathi\n\nMay your life be filled with love, happiness and endless memories.\n\n✨ Best Wishes Forever ✨"
);

},500);

}

// ===============================
// SCROLL REVEAL
// ===============================

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{
threshold:0.1
}

);

document.querySelectorAll(

".title,.card,.timeline-item,.schedule-box,.wish-box,.footer"

).forEach(el=>{

el.classList.add("reveal");

observer.observe(el);

});

// ===============================
// PREVENT IMAGE DRAGGING
// ===============================

document.querySelectorAll("img")
.forEach(img=>{

img.setAttribute(
"draggable",
"false"
);

});

// ===============================
// PAGE FADE LOAD
// ===============================

document.body.style.opacity = "0";

window.addEventListener("load",()=>{

document.body.style.transition =
"opacity 1s";

document.body.style.opacity = "1";

});

// ===============================
// SCRIPT END
// ===============================