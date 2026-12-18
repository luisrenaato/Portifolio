(function(){
var PROJ=[
{n:"Rookie Rocket",theme:"rookie",tag:"NASA Space Apps · 1º Goiânia",s:"Você é o estagiário: monte o satélite, caiba no orçamento, lance.",img:"assets/rookie-real.webp",
 p:"Jogo educativo de missões espaciais: o jogador monta um satélite — câmera, painel solar, antena, órbita e foguete — dentro de um orçamento limitado para monitorar queimadas no Cerrado. Cada escolha tem consequência (peso pede foguete maior, instrumento pede energia) e o robô mentor explica exatamente por que a missão falhou. 1º lugar no NASA Space Apps Goiânia; agora estamos competindo na etapa global. Minha parte: desenvolvimento, integração, produto e design.",
 stack:["Jogo","Web","Produto","Design"],lk:[["Jogar a demo","https://annacdiniz-dev.github.io/Rookie-Rocket-demo/"]]},
{n:"Grão a Grão",theme:"grao",tag:"Produto social",s:"Doação registrada, validada e reconhecida — sem perder o rastro.",img:"assets/grao-real.webp",
 p:"Plataforma que organiza a captação de doações de alimentos para creches, instituições de acolhimento e lares de idosos, com rastreabilidade: a entrega é registrada, a contribuição é validada, gera pontuação em Grão Verde e vira certificado Amigo da ONG. Fui a campo antes de desenhar — OVG, instituições e Ouvidoria. Minha parte: problema, proposta, funcionalidades, identidade e a Dona Papuda, que desenhei à mão.",
 stack:["Produto","UX/UI","Identidade visual"],lk:[["Abrir o site","https://luisrenaato.github.io/grao-a-grao/"],["GitHub","https://github.com/luisrenaato/grao-a-grao"]]},
{n:"Synth — Libras",theme:"synth",tag:"Acessibilidade · visão computacional",s:"27 letras de Libras pela câmera — inclusive as com movimento.",img:"assets/synth-camera.webp",
 p:"Reconhece o alfabeto manual de Libras em tempo real pelos 21 pontos da mão: 22 letras pela pose e 5 pelo movimento (Ç, H, J, K e Z), com a letra falada em voz alta. Tem modo treino que sorteia a letra e confere o sinal, e calibração pessoal: você grava amostras do seu sinal e o sistema aprende o seu jeito de sinalizar.",
 stack:["Visão computacional","MediaPipe","JavaScript"],lk:[["Abrir","https://luisrenaato.github.io/Synth/"],["GitHub","https://github.com/luisrenaato/Synth"]]},
{n:"BoviTech",theme:"bovitech",tag:"Dados",s:"Formulário → planilha → painel: pesquisa bovina em gráfico.",img:"assets/bovitech-real.webp",
 p:"Dashboard de uma pesquisa acadêmica sobre criação de bovinos: lê as respostas direto do Google Sheets e monta páginas de rebanho, alimentação, saúde e manejo, ambiente e estatística. Filtros globais por qualquer coluna, gráficos que trocam de tipo (barras, setores, pontos, linhas, ogiva) e laboratório estatístico com histograma, boxplot e tabela de frequência. A marca do boizinho eu desenhei à mão.",
 stack:["JavaScript","Chart.js","Estatística"],lk:[["Abrir a demo","https://luisrenaato.github.io/BoviTech/"],["GitHub","https://github.com/luisrenaato/BoviTech"]]},
{n:"Covil Dev",theme:"covil",tag:"Produto próprio · estudo",s:"Estudar programação virou caçada.",img:"assets/covil-real.webp",
 p:"Trilha gratuita de programação em três blocos — base, faculdade e concurso: 151 tópicos em ordem de aprendizado, cada um com vídeo e material gratuito reconhecido, exercícios com gabarito, flashcards com repetição espaçada e 41 desafios de código com testes automáticos. O Caco, mascote que desenhei à mão, acompanha seu desempenho e recomenda o próximo passo.",
 stack:["JavaScript","Produto","Design","Educação"],lk:[["Abrir","https://luisrenaato.github.io/covil-dev/"],["GitHub","https://github.com/luisrenaato/covil-dev"]]}
];
var $=function(i){return document.getElementById(i)};
function tick(){$('clock').textContent=new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'}).format(new Date())}
tick();setInterval(tick,30000);
var list=$('list'),dlg=$('dlg'),dc=$('dc');
PROJ.forEach(function(p,i){
 var b=document.createElement('button');b.className='work';b.type='button';
 b.innerHTML='<span class="num">0'+(i+1)+'</span><span><span class="tag">'+p.tag+'</span><h3>'+p.n+'</h3><p>'+p.s+'</p></span><span class="arrow" aria-hidden="true">↗</span>';
 b.onclick=function(){
  dlg.className='dlg-'+p.theme;dlg.setAttribute('aria-label',p.n);dc.innerHTML='<p class="tag">'+p.tag+'</p><h3>'+p.n+'</h3>'+(p.img?'<figure class="shot"><img src="'+p.img+'" alt="Foto real do projeto '+p.n+'"><figcaption>Foto real do projeto</figcaption></figure>':'')+'<p>'+p.p+'</p><p style="margin-top:22px">'+p.stack.map(function(s){return '<span class="pill">'+s+'</span>'}).join('')+'</p>'+p.lk.map(function(l){return '<a class="lk" target="_blank" rel="noopener noreferrer" href="'+l[1]+'">'+l[0]+' ↗</a>'}).join('');
  dlg.showModal();dlg.scrollTop=0;
 };
 list.appendChild(b);
});
$('dx').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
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
