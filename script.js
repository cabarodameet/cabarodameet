// GOLD PARTICLES
const canvas = document.getElementById("goldCanvas");
if(canvas){
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for(let i=0;i<100;i++){
    particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*3,
        speed:Math.random()*1
    });
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#d4af37";
    particles.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
        p.y += p.speed;
        if(p.y>canvas.height) p.y=0;
    });
    requestAnimationFrame(animate);
}
animate();
}

// STOCK TICKER
const ticker = document.getElementById("ticker");
if(ticker){
let text = " NIFTY 50 ▲ 21,340 +1.2%   |   SENSEX ▲ 70,980 +0.9%   |   GOLD ₹62,400 ▲   |   USD/INR 83.12 ▼   |   CRUDE $78.30 ▲   ";
ticker.innerText = text.repeat(10);
}

// SCROLL FADE
const sections=document.querySelectorAll(".fade");
window.addEventListener("scroll",()=>{
    sections.forEach(sec=>{
        const top=sec.getBoundingClientRect().top;
        if(top<window.innerHeight-100){
            sec.style.opacity=1;
            sec.style.transform="translateY(0)";
        }
    });
});