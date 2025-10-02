// Simple confetti and gift interaction
const giftBtn = document.getElementById('giftBtn');
const lid = document.getElementById('lid');
const inside = document.getElementById('inside');
const confettiCanvas = document.getElementById('confetti');
let opened = false;

// Setup canvas
confettiCanvas.width = innerWidth;
confettiCanvas.height = innerHeight;
const ctx = confettiCanvas.getContext('2d');

function rand(min,max){return Math.random()*(max-min)+min}

// simple confetti particle system
function makeConfetti(x,y){
  const pieces = [];
  const colors = ['#ff6b6b','#ffd166','#6ab04a','#6bc5ff','#c084fc','#ffb3c1'];
  for(let i=0;i<90;i++){
    pieces.push({
      x, y,
      vx: rand(-6,6),
      vy: rand(-12,-4),
      ang: rand(0,Math.PI*2),
      av: rand(-0.2,0.2),
      size: rand(6,12),
      color: colors[Math.floor(Math.random()*colors.length)],
      life: rand(60,120)
    });
  }
  return pieces;
}

let confetti = [];
function update(){
  ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  confetti.forEach((p,i)=>{
    p.vy += 0.35; // gravity
    p.x += p.vx;
    p.y += p.vy;
    p.ang += p.av;
    p.life--;
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.ang);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    ctx.restore();
  });
  confetti = confetti.filter(p=>p.life>0 && p.y < confettiCanvas.height + 50);
  requestAnimationFrame(update);
}
update();

function openGift(){
  if(opened) return;
  opened = true;
  // animate lid lift
  lid.animate([
    { transform: 'translateY(0px)'},
    { transform: 'translateY(-40px) rotate(-6deg)'}
  ], {duration:450, easing:'cubic-bezier(.2,.9,.2,1)', fill:'forwards'});
  // show inside flower
  setTimeout(()=>inside.classList.add('show'), 320);
  // confetti burst from center
  const rect = giftBtn.getBoundingClientRect();
  const cx = rect.left + rect.width/2;
  const cy = rect.top + 30;
  confetti = confetti.concat(makeConfetti(cx, cy));
  // small repeat bursts
  let bursts = 0;
  const burstInterval = setInterval(()=>{
    confetti = confetti.concat(makeConfetti(cx + rand(-40,40), cy + rand(-10,40)));
    bursts++;
    if(bursts>4) clearInterval(burstInterval);
  }, 220);
}

// resize canvas
window.addEventListener('resize', ()=>{
  confettiCanvas.width = innerWidth;
  confettiCanvas.height = innerHeight;
});

giftBtn.addEventListener('click', openGift);

// Accessibility: allow Enter/Space
giftBtn.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openGift();
  }
});
