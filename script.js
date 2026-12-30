const roles=["security monitoring","threat detection","SOC operations","incident investigation"];
let roleIndex=0;const roleEl=document.getElementById("rotating-role");
setInterval(()=>{roleIndex=(roleIndex+1)%roles.length;roleEl.style.opacity=0;setTimeout(()=>{roleEl.textContent=roles[roleIndex];roleEl.style.opacity=1},220)},2400);
roleEl.style.transition="opacity .2s";
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
const canvas=document.getElementById("network-canvas"),ctx=canvas.getContext("2d");let nodes=[];
function resize(){const rect=canvas.getBoundingClientRect();canvas.width=rect.width*devicePixelRatio;canvas.height=rect.height*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);nodes=Array.from({length:Math.max(30,Math.floor(rect.width/22))},()=>({x:Math.random()*rect.width,y:Math.random()*rect.height,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24}));}
function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);nodes.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.fillStyle="rgba(87,227,208,.55)";ctx.fillRect(p.x,p.y,2,2);for(let j=i+1;j<nodes.length;j++){const q=nodes[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<125){ctx.strokeStyle=`rgba(87,227,208,${(1-d/125)*.13})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}});requestAnimationFrame(draw);}
resize();window.addEventListener("resize",resize);draw();
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduce){document.querySelectorAll(".tilt").forEach(card=>{card.addEventListener("mousemove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(700px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-2px)`});card.addEventListener("mouseleave",()=>card.style.transform="");});}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("section:not(.hero) .section-heading, section:not(.hero) .section-label, .skill-card,.project-card,.cert-card,.recommendation-card,.education-card,.about-grid").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
const lightbox=document.getElementById("lightbox"),lightboxImg=document.getElementById("lightbox-image"),lightboxTitle=document.getElementById("lightbox-title");
document.querySelectorAll(".recommendation-card").forEach(btn=>btn.addEventListener("click",()=>{lightboxImg.src=btn.dataset.image;lightboxTitle.textContent="LINKEDIN RECOMMENDATION / "+btn.dataset.name.toUpperCase();lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");lightboxImg.src="";document.body.style.overflow=""}
document.querySelector(".lightbox-close").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
