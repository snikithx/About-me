const canvas=document.getElementById('starfield'),ctx=canvas.getContext('2d');let stars=[],w,h,raf,motion=true;
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:Math.min(180,Math.floor(innerWidth/6))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.35+.2,a:Math.random()*.6+.2,p:Math.random()*6,s:Math.random()*.16+.025}));}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);const t=Date.now()/900;for(const q of stars){ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,Math.PI*2);ctx.fillStyle=`rgba(190,218,255,${q.a*(.65+Math.sin(t+q.p)*.35)})`;ctx.fill();if(motion){q.y-=q.s;if(q.y<0){q.y=innerHeight;q.x=Math.random()*innerWidth;}}}if(motion)raf=requestAnimationFrame(draw);}
resize();draw();addEventListener('resize',()=>{resize();if(!motion)draw();});
const glow=document.querySelector('.cursor-glow');document.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});
document.getElementById('motionToggle').addEventListener('click',e=>{motion=!motion;document.body.classList.toggle('no-motion',!motion);e.currentTarget.innerHTML=`<i></i> MOTION ${motion?'ON':'OFF'}`;if(motion)draw();else cancelAnimationFrame(raf);});
const title=document.querySelector('.glitch');setInterval(()=>{if(!motion)return;title.style.transform=Math.random()>.94?'translateX(2px)':'translateX(0)';},160);

// Interactive avatar: follows the pointer subtly and reacts when clicked.
const avatarWrap = document.querySelector('.avatar-wrap');
const avatarImage = document.querySelector('.avatar img');
if (avatarWrap && avatarImage) {
  avatarWrap.addEventListener('pointermove', event => {
    const rect = avatarWrap.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    avatarImage.style.transform = `scale(1.12) rotateY(${dx * 12}deg) rotateX(${-dy * 10}deg)`;
  });
  avatarWrap.addEventListener('pointerleave', () => {
    avatarImage.style.transform = '';
  });
  avatarWrap.addEventListener('click', () => {
    avatarWrap.classList.remove('is-active');
    void avatarWrap.offsetWidth;
    avatarWrap.classList.add('is-active');
    setTimeout(() => avatarWrap.classList.remove('is-active'), 850);
  });
}

// A gentle stream of sakura petals, mostly drifting down from the tree side.
const petalLayer = document.querySelector('.petal-layer');
if (petalLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 19; i++) {
    const petal = document.createElement('span');
    petal.className = 'falling-petal';
    petal.style.setProperty('--x', `${Math.random() * 100}%`);
    petal.style.setProperty('--size', `${7 + Math.random() * 9}px`);
    petal.style.setProperty('--duration', `${9 + Math.random() * 13}s`);
    petal.style.setProperty('--delay', `${-Math.random() * 20}s`);
    petal.style.setProperty('--drift', `${-65 + Math.random() * 130}px`);
    petal.style.setProperty('--opacity', `${0.35 + Math.random() * 0.5}`);
    petalLayer.appendChild(petal);
  }
}
