// ==========================
// script.js
// ==========================

// Smooth Page Loading
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Contact Form Submit
const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("✅ Your data successfully submitted!");

        form.reset();

    });

}

// Navbar Active Effect

const links = document.querySelectorAll(".navbar ul li a");

links.forEach(link=>{

    link.addEventListener("click",function(){

        links.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});

// Scroll Animation

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(60px)";

card.style.transition=".7s";

observer.observe(card);

});

// Counter Animation

const counters=document.querySelectorAll(".counter h2");

let started=false;

window.addEventListener("scroll",()=>{

const counterSection=document.querySelector(".counter");

if(!counterSection) return;

const position=counterSection.offsetTop-400;

if(window.scrollY>position && !started){

started=true;

counters.forEach(counter=>{

let target=parseInt(counter.innerText);

let count=0;

let speed=target/100;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

}

update();

});

}

});

// Hero Button Hover Animation

const heroBtn=document.querySelector(".hero-btn");

if(heroBtn){

heroBtn.addEventListener("mouseenter",()=>{

heroBtn.style.transform="scale(1.08)";

});

heroBtn.addEventListener("mouseleave",()=>{

heroBtn.style.transform="scale(1)";

});

}

// Navbar Shadow

window.addEventListener("scroll",()=>{

const nav=document.querySelector("header");

if(window.scrollY>30){

nav.style.boxShadow="0 10px 20px rgba(0,0,0,.15)";

}else{

nav.style.boxShadow="0 2px 10px rgba(0,0,0,.1)";

}

});

// Welcome Message

console.log("Welcome to Royal Web Solutions");

// End