const text = [
"Full Stack Developer",
"Frontend Developer",
"Backend Developer",
"WordPress Expert",
"UI Designer",
"SEO Optimizer"
];

let speed = 100;
let textIndex = 0;
let charIndex = 0;

const typing = document.querySelector(".typing");

function type(){
if(charIndex < text[textIndex].length){
typing.textContent += text[textIndex].charAt(charIndex);
charIndex++;
setTimeout(type, speed);
}else{
setTimeout(erase,1500);
}
}

function erase(){
if(charIndex > 0){
typing.textContent = text[textIndex].substring(0,charIndex-1);
charIndex--;
setTimeout(erase,50);
}else{
textIndex++;
if(textIndex>=text.length) textIndex=0;
setTimeout(type,500);
}
}

document.addEventListener("DOMContentLoaded",function(){
if(text.length) setTimeout(type,1000);
});

window.addEventListener("load",()=>{
document.querySelector(".loader").style.display="none";
});


const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e=>{
cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";
});


if (document.getElementById("particles-js")) {
particlesJS("particles-js", {
"particles": {
"number": { "value": 80 },
"color": { "value": "#4cc9f0" },
"shape": { "type": "circle" },
"opacity": { "value": 0.5 },
"size": { "value": 3 },
"line_linked": {
"enable": true,
"distance": 150,
"color": "#4cc9f0",
"opacity": 0.4,
"width": 1
},
"move": {
"enable": true,
"speed": 2
}
},
"interactivity": {
"events": {
"onhover": { "enable": true, "mode": "repulse" }
}
}
});
}

const card = document.querySelector(".profile-card");

document.addEventListener("mousemove",(e)=>{

let x = (window.innerWidth / 2 - e.pageX) / 25;
let y = (window.innerHeight / 2 - e.pageY) / 25;

card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;

});

const light = document.querySelector(".spotlight");

document.addEventListener("mousemove",(e)=>{
light.style.left = e.clientX + "px";
light.style.top = e.clientY + "px";
});
function reveal(){
var reveals = document.querySelectorAll(".reveal");

for(var i = 0; i < reveals.length; i++){

var windowHeight = window.innerHeight;
var elementTop = reveals[i].getBoundingClientRect().top;
var elementVisible = 100;

if(elementTop < windowHeight - elementVisible){
reveals[i].classList.add("active");
}
}
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);


const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

toggle.addEventListener("click", ()=>{
nav.classList.toggle("active");
});

const spotlight = document.querySelector(".spotlight");

document.addEventListener("mousemove", e=>{
spotlight.style.left = e.clientX + "px";
spotlight.style.top = e.clientY + "px";
});



