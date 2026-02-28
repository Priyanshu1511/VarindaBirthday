// ================= CURSOR =================
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', e=>{
    cursor.style.left = e.clientX+"px";
    cursor.style.top = e.clientY+"px";
});

// ================= MUSIC =================
const music = document.getElementById("bg-music");

// load saved song
const savedSong = localStorage.getItem("selectedSong");
if(savedSong){
    music.src = savedSong;
}

// ================= GREETING =================
const greetingText =
"Hey You Know What! You're the most adorable human I ever met! 💖";

const greetingElement=document.querySelector('.greeting');
let charIndex=0;

function typeGreeting(){
if(charIndex<greetingText.length){
greetingElement.textContent+=greetingText.charAt(charIndex);
charIndex++;
setTimeout(typeGreeting,100);
}
}

// ================= FLOATING =================
const floatingElements=['💖','✨','🌸','💫','💕'];

function createFloating(){
const el=document.createElement('div');
el.className='floating';
el.textContent=floatingElements[Math.floor(Math.random()*5)];
el.style.left=Math.random()*100+'vw';
el.style.top=Math.random()*100+'vh';
el.style.fontSize=(Math.random()*20+20)+'px';

document.body.appendChild(el);

gsap.to(el,{
y:-500,
rotation:360,
duration:6,
opacity:1,
onComplete:()=>el.remove()
});
}

// ================= PAGE LOAD =================
window.addEventListener('load',()=>{

// title animation
gsap.to('h1',{
opacity:1,
y:20,
duration:1,
ease:"bounce.out"
});

// button animation
gsap.to('.cta-button',{
opacity:1,
y:-20,
duration:1,
ease:"back.out"
});

typeGreeting();
setInterval(createFloating,1000);

// singer selection
document.querySelectorAll(".singer-card")
.forEach(card=>{

card.addEventListener("click",()=>{

const selectedSong=card.dataset.song;

localStorage.setItem("selectedSong",selectedSong);

music.src=selectedSong;
music.volume=0;

music.play().then(()=>{
gsap.to(music,{
volume:0.5,
duration:2
});
});

// hide selector
gsap.to(".music-selection",{
opacity:0,
scale:0.9,
duration:0.6,
onComplete:()=>{
document.querySelector(".music-selection").style.display="none";
}
});

});
});
});

// ================= BUTTON TRANSITION =================
document.querySelector('.cta-button')
.addEventListener('click',()=>{

gsap.to('body',{
opacity:0,
duration:1,
onComplete:()=>{
window.location.href='cause.html';
}
});

});