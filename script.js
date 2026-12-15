(function(){
var PROJ=[
{n:"Rookie Rocket",tag:"NASA Space Apps · 1º Goiânia",s:"Monte o foguete. Lance. Aprenda física jogando.",img:"assets/icone-rocket.svg",
 p:"Jogo de astronomia criado no NASA Space Apps Goiânia: 1º lugar na cidade e Global Nominee na etapa internacional. Minha parte: desenvolvimento, integração, produto e design. 43h10 acordado no Hub.",
 stack:["Jogo","Web","Produto","Design"],lk:[["Jogar a demo","https://annacdiniz-dev.github.io/Rookie-Rocket-demo/"]]},
{n:"Grão a Grão",tag:"Produto social",s:"Cada doação tem um destino. Nós conferimos.",img:"assets/dona-papuda-1.webp",
 p:"Transparência para doações de alimentos a orfanatos e lares de idosos. Fui a campo antes de desenhar: OVG, instituições e Ouvidoria. Minha parte: problema, proposta, funcionalidades, identidade e a mascote Dona Papuda, que eu desenhei.",
 stack:["Produto","UX/UI","Identidade visual"],lk:[["Abrir o site","https://luisrenaato.github.io/grao-a-grao/"],["GitHub","https://github.com/luisrenaato/grao-a-grao"]]},
{n:"LocalizaAI",tag:"Produto · Goiânia",s:"O que está rolando na cidade, num mapa vivo.",img:"",
 p:"App para descobrir eventos em Goiânia com mapa ao vivo e filtro por data. Coordeno produto, arquitetura e prioridades; MVP funcional em piloto. Validação com 100+ pessoas.",
 stack:["Produto","Arquitetura","MVP","Pesquisa"],lk:[["ailocaliza.com.br","https://ailocaliza.com.br"]]},
{n:"Synth — Libras",tag:"Acessibilidade · visão computacional",s:"O alfabeto de Libras reconhecido pela câmera.",img:"assets/synth-tela.webp",
 p:"Reconhecimento do alfabeto de Libras pela câmera: 27 letras, 22 poses estáticas e 5 com movimento, em tempo real.",
 stack:["Visão computacional","MediaPipe","JavaScript"],lk:[["Abrir","https://luisrenaato.github.io/Synth/"],["GitHub","https://github.com/luisrenaato/Synth"]]},
{n:"BoviTech",tag:"Dados",s:"Do campo à decisão: pesquisa vira gráfico.",img:"assets/icone-bovitech.svg",
 p:"Painel de dados de pesquisa acadêmica sobre bovinos, com dados reais: filtros, gráficos interativos, histograma, boxplot e estatística descritiva.",
 stack:["JavaScript","Chart.js","Estatística"],lk:[["Abrir a demo","https://luisrenaato.github.io/BoviTech/"],["GitHub","https://github.com/luisrenaato/BoviTech"]]},
{n:"Covil Dev",tag:"Produto próprio · estudo",s:"Estudar programação virou caçada.",img:"",
 p:"Plataforma de estudo de programação que construí e abri para outros: 151 tópicos, 604 exercícios, 302 flashcards e 41 desafios com código executável.",
 stack:["JavaScript","Produto","Design","Educação"],lk:[["Abrir","https://luisrenaato.github.io/covil-dev/"],["GitHub","https://github.com/luisrenaato/covil-dev"]]}
];
var $=function(i){return document.getElementById(i)};
function tick(){var d=new Date();$('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
tick();setInterval(tick,30000);
var list=$('list'),dlg=$('dlg'),dc=$('dc');
PROJ.forEach(function(p,i){
 var b=document.createElement('button');b.className='work';b.type='button';
 b.innerHTML='<span class="num">0'+(i+1)+'</span><span><span class="tag">'+p.tag+'</span><h3>'+p.n+'</h3><p>'+p.s+'</p></span><span class="arrow">↗</span>';
 b.onclick=function(){
  dc.innerHTML='<p class="tag">'+p.tag+'</p><h3>'+p.n+'</h3>'+(p.img?'<img src="'+p.img+'" alt="">':'')+'<p>'+p.p+'</p><p style="margin-top:22px">'+p.stack.map(function(s){return '<span class="pill">'+s+'</span>'}).join('')+'</p>'+p.lk.map(function(l){return '<a class="lk" href="'+l[1]+'">'+l[0]+' ↗</a>'}).join('');
  dlg.showModal();dlg.scrollTop=0;
 };
 list.appendChild(b);
});
$('dx').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
$('cp').onclick=function(){var e=this.dataset.e,m=$('cm');(navigator.clipboard?navigator.clipboard.writeText(e):Promise.reject()).then(function(){m.textContent='Copiado.'},function(){m.textContent='Copie manualmente: '+e})};
})();
/* v5 reveal cinematográfico */
(function(){var els=document.querySelectorAll('.rv');
 if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12});
 els.forEach(function(e){io.observe(e)});
 document.querySelectorAll('.work').forEach(function(w,i){w.style.transitionDelay=(i*0.09)+'s'});
})();

/* v9: círculo/lupa — pixel art só onde está o mouse/dedo; tirar volta a foto */
(function(){
 var box=document.getElementById('scratch'); if(!box) return;
 var touching=false;
 function move(e){
  var r=box.getBoundingClientRect();
  var x=e.clientX-r.left, y=e.clientY-r.top;
  if(x<0||y<0||x>r.width||y>r.height){box.classList.remove('on');return}
  var rad=Math.max(56,Math.min(88,r.width*0.21));
  box.style.setProperty('--mx',x+'px');
  box.style.setProperty('--my',y+'px');
  box.style.setProperty('--r',rad+'px');
  box.classList.add('on');
 }
 function off(){touching=false;box.classList.remove('on')}
 box.addEventListener('pointermove',function(e){
  if(e.pointerType==='mouse'||touching) move(e);
 });
 box.addEventListener('pointerdown',function(e){touching=true;move(e)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){box.addEventListener(ev,off)});
})();
