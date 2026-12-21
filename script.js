const pages=[...document.querySelectorAll('.page')], nav=[...document.querySelectorAll('.nav')];
function showPage(id){pages.forEach(p=>p.classList.toggle('active',p.id===id));nav.forEach(n=>n.classList.toggle('active',n.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});}
nav.forEach(n=>n.addEventListener('click',()=>showPage(n.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.goto)}));
document.getElementById('year').textContent=new Date().getFullYear();
function tick(){const d=new Date();document.getElementById('clock').textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(v=>String(v).padStart(2,'0')).join(':')}
tick();setInterval(tick,1000);
const projects=[
{name:'Personal Portfolio',year:'2026',status:'In progress',desc:"A personal corner of the internet to share what I build, what I like and what I'm exploring.",a:'HTML',b:'CSS',tags:['portfolio','web','design']},
{name:'Minecraft Experiments',year:'2026',status:'Exploring',desc:'Gaming experiments, client customisation ideas and small tools built around the games I enjoy.',a:'Minecraft',b:'Java',tags:['gaming','minecraft','experiments']},
{name:'Discord Tools',year:'2026',status:'Concept',desc:'Ideas for useful Discord utilities, community tools and simple automation projects.',a:'JavaScript',b:'Discord',tags:['discord','bots','tools']},
{name:'Digital Lab',year:'2026',status:'Learning',desc:'A collection of web experiments, interface concepts and creative technology tests.',a:'UI design',b:'JavaScript',tags:['creative','technology','learning']}
];let current=0;
function renderProject(){const p=projects[current];document.getElementById('projectName').textContent=p.name;document.getElementById('projectYear').textContent=p.year;document.getElementById('projectStatus').textContent=p.status;document.getElementById('projectDescription').textContent=p.desc;document.getElementById('techOne').textContent=p.a;document.getElementById('techTwo').textContent=p.b;document.getElementById('projectTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');document.getElementById('dots').innerHTML=projects.map((_,i)=>`<button aria-label="Project ${i+1}" class="${i===current?'active':''}" data-index="${i}"></button>`).join('');document.querySelectorAll('#dots button').forEach(b=>b.addEventListener('click',()=>{current=Number(b.dataset.index);renderProject()}))}
document.getElementById('prevProject').addEventListener('click',()=>{current=(current+projects.length-1)%projects.length;renderProject()});
document.getElementById('nextProject').addEventListener('click',()=>{current=(current+1)%projects.length;renderProject()});renderProject();
document.getElementById('setupLink').addEventListener('click',e=>{e.preventDefault();const t=document.getElementById('toast');t.textContent='Add your PC specs, phone and favourite apps here.';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)});
document.getElementById('playPreview').addEventListener('click',()=>{const t=document.getElementById('toast');t.textContent='Add your Spotify playlist embed to enable music playback.';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)});

/* =================================
   PREDITOR MUSIC — PREMIUM EDITION
================================= */

#music {
  padding-top: 28px;
}

#music .page-heading h2 {
  font-size: 36px;
  letter-spacing: -2px;
  font-weight: 800;
}

#music .page-heading p {
  color: #858d92;
  letter-spacing: .4px;
}

#music .music-card {
  background: linear-gradient(145deg, #0d1519, #070b0e 65%);
  border: 1px solid #1b2b33;
  border-radius: 22px;
  padding: 20px;
  box-shadow: 0 15px 45px rgba(0,0,0,.35);
  position: relative;
  overflow: hidden;
}

#music .music-card::before {
  content: "";
  position: absolute;
  width: 220px;
  height: 220px;
  background: #087bff;
  filter: blur(110px);
  opacity: .13;
  right: -100px;
  top: -100px;
  pointer-events: none;
}

#music .card-top {
  position: relative;
  z-index: 1;
  padding-bottom: 20px;
  border-bottom: 1px solid #1b292f;
}

#music .card-top strong {
  font-size: 11px;
  letter-spacing: 2px;
  color: #cbd5dc;
}

#music .spotify-placeholder {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 22px 0;
  background: #101a20;
  border: 1px solid #1c303a;
  padding: 14px;
  border-radius: 17px;
}

#music .cover-art {
  width: 105px;
  height: 105px;
  flex-shrink: 0;
  border-radius: 13px;
  background: linear-gradient(145deg,#111d26,#087bff);
  box-shadow: 0 5px 25px #087bff30;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

#music .cover-art span {
  font-size: 48px;
  color: white;
  font-weight: 800;
}

#music .cover-art small {
  font-size: 7px;
  letter-spacing: 2px;
  color: #dcecff;
}

#music .track-meta {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

#music .track-meta b {
  font-size: 16px;
  color: white;
}

#music .track-meta span {
  font-size: 11px;
  color: #8c9aa2;
}

#music .track-meta .play {
  display: inline-block;
  text-decoration: none;
  color: #07100b;
  background: #1ed760;
  padding: 9px 13px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
  width: fit-content;
  margin-top: 5px;
}

#music iframe {
  display: block;
  position: relative;
  z-index: 1;
  width: 100%;
  border-radius: 14px;
  background: #101010;
}

#music .hint {
  position: relative;
  z-index: 1;
  color: #168bff;
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 18px;
  text-align: center;
}

#music .equalizer i {
  background: #168bff;
  box-shadow: 0 0 9px #168bff80;
}

@media(max-width:480px) {
  #music .music-card {
    padding: 14px;
  }

  #music .cover-art {
    width: 85px;
    height: 85px;
  }

  #music .cover-art span {
    font-size: 38px;
  }
}
