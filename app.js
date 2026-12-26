const $=s=>document.querySelector(s), app=$('#app');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('g0v-'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('g0v-'+k,JSON.stringify(v));return true}catch{return false}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const icon={id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c1-3 5-3 6 0M14 10h4M14 14h4"/>',
est:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-9 15-9 16 0"/>',
doc:'<path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7"/>',
app:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v8M9 12l3 3 3-3"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v.1"/>'};
const serv=[['identidade','id','Identidade demonstrativa','Monte um cartão de identificação fictício.'],
['estudante','est','Carteirinha estudantil','Crie, imprima ou salve um modelo de exemplo.'],
['perfil','user','Meu perfil','Veja o usuário fictício desta demonstração.'],
['documentos','doc','Meus documentos','Acesse os dois modelos em um só lugar.'],
['instalar','app','Instalar no celular','Coloque o g0v na tela de início.'],
['sobre','info','Sobre o projeto','O que é real e o que é simulação.']];
const cards=l=>l.map(([h,i,t,d])=>`<a class="card" href="#${h}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon[i]}</svg><h2>${t}</h2><p>${d}</p></a>`).join('');
const page=(t,p,x='')=>`<h1>${t}</h1><p class="lead">${p}</p>${x}`;
const logged=()=>load('login',false);
let termo='',cat='Todos',verso=false;
const cats={Todos:[],Documentos:['identidade','documentos'],'Educação':['estudante'],Conta:['perfil','instalar','sobre']};
const chips=()=>`<div class="chips">${Object.keys(cats).map(c=>`<button data-a="cat" data-k="${c}" aria-pressed="${c===cat}">${c}</button>`).join('')}</div>`;
const views={
inicio:()=>`<section class="hero">`+page('Serviços de exemplo, em um só lugar','Explore um portal fictício criado para um trabalho escolar.',`<p><a class="btn" href="#${logged()?'perfil':'entrar'}">${logged()?'Abrir meu perfil':'Entrar na demonstração'}</a></p>`)+`</section>${chips()}<div class="grid">${cards(serv.filter(s=>cat==='Todos'||cats[cat].includes(s[0])))}</div>`,
servicos:()=>{const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const r=serv.filter(s=>n(s[2]+s[3]).includes(n(termo)));
return page('Serviços',termo?`Resultados para “${esc(termo)}”`:'Todos os serviços da demonstração.',r.length?`<div class="grid">${cards(r)}</div>`:'<p>Nada encontrado. Tente “identidade” ou “estudantil”.</p><button data-a="limpar">Ver todos</button>')},
entrar:()=>page('Entrar na demonstração','Não há senha nem cadastro. Nunca digite uma senha real aqui.','<button data-a="entrar">Entrar como usuário fictício</button>'),
perfil:()=>page('Alex Exemplo','Usuário fictício. E-mail: alex@exemplo.invalid',`<div class="grid">${cards(serv.slice(0,2).concat([serv[3]]))}</div><div class="acoes"><button class="sec" data-a="sair">Sair</button></div>`),
documentos:()=>page('Meus documentos','Modelos sem nenhuma validade.',`<div class="grid">${cards(serv.slice(0,2))}</div>`),
instalar:()=>page('Instalar no iPhone','Publique em HTTPS e abra o endereço no Safari.','<ol><li>Toque em Compartilhar.</li><li>Escolha “Adicionar à Tela de Início”.</li><li>Confirme em “Adicionar”.</li></ol><p>No Android, abra no Chrome, toque no menu ⋮ e em “Adicionar à tela inicial” ou “Instalar app”.</p>'),
sobre:()=>page('Sobre o g0v','Trabalho escolar inspirado na organização de portais de serviços.','<p>O g0v não tem vínculo com o gov.br nem com qualquer órgão. Os dados digitados e as fotos ficam somente neste navegador, sem envio a servidores.</p><button class="sec" data-a="apagar">Apagar meus dados deste aparelho</button>')};
const docs={identidade:{titulo:'Identidade demonstrativa',card:'IDENTIFICAÇÃO FICTÍCIA',cor:'#0b2a6f',campos:[['nome','Nome','Alex Exemplo'],['nasc','Nascimento','01/01/2000'],['cidade','Cidade fictícia','Vila Modelo']],fixo:['Código','DEMO-0000']},
estudante:{titulo:'Carteirinha estudantil',card:'ESTUDANTE (EXEMPLO)',cor:'#1547c0',campos:[['nome','Nome','Alex Exemplo'],['inst','Instituição de ensino','Escola Modelo'],['curso','Curso','Curso de Exemplo']],fixo:['Validade','SEM VALIDADE']}};
let foto=null;
function desenha(k){const d=docs[k],v=load(k,{}),cv=$('canvas');if(!cv)return;const c=cv.getContext('2d');
const txt=(s,x,y,f,col,w)=>{c.font=f+'px system-ui,sans-serif';c.fillStyle=col;c.fillText(s,x,y,w)};
c.fillStyle='#fff';c.fillRect(0,0,1000,630);c.fillStyle=d.cor;c.fillRect(0,0,1000,130);
txt('g0v escola',40,84,'bold 52','#fff');txt(d.card,450,80,'bold 30','#fff',510);
c.fillStyle='#dbe4f7';c.fillRect(40,170,270,350);
if(foto){const s=Math.max(270/foto.width,350/foto.height),w=270/s,h=350/s;c.drawImage(foto,(foto.width-w)/2,(foto.height-h)/2,w,h,40,170,270,350)}else txt('Sua foto',105,355,'30','#44557d');
d.campos.concat([[null,d.fixo[0],d.fixo[1]]]).forEach(([id,l,p],i)=>{const y=200+i*93;txt(l,350,y,'24','#53607f');txt(id?(v[id]||p):p,350,y+40,'bold 36','#17213a',610)});
if(verso){c.fillStyle='#fff';c.fillRect(0,130,1000,420);txt('Verso do modelo',60,240,'bold 46','#17213a');txt('Criado para um trabalho escolar.',60,320,'34','#53607f');txt('Não identifica ninguém e não dá direito a benefícios.',60,375,'34','#53607f',880);txt('g0v escola',60,480,'bold 40',d.cor)}
c.save();c.translate(500,330);c.rotate(-.42);c.textAlign='center';c.globalAlpha=.24;
for(let y=-330;y<=330;y+=130)txt('DEMONSTRAÇÃO • SEM VALIDADE • DEMONSTRAÇÃO',0,y,'bold 46','#c00020');c.restore();
c.fillStyle='#b0001c';c.fillRect(0,550,1000,80);c.textAlign='center';txt('MODELO FICTÍCIO – SEM VALIDADE OFICIAL',500,602,'bold 36','#fff');c.textAlign='left'}
function carregaFoto(k){foto=null;const s=load('foto-'+k,null);if(!s)return desenha(k);const i=new Image();i.onload=()=>{foto=i;desenha(k)};i.src=s}
function editor(k){const d=docs[k],v=load(k,{});app.innerHTML=page(d.titulo,'Use dados inventados. O aviso de demonstração não pode ser removido.',`<div class="editor"><form onsubmit="return false">${d.campos.map(([id,l,p])=>`<label>${l}<input name="${id}" maxlength="32" value="${esc(v[id]||'')}" placeholder="${p}"></label>`).join('')}<label>Foto<input type="file" accept="image/*"></label><p id="msg" role="status"></p></form><div><canvas width="1000" height="630" role="img" aria-label="Prévia do modelo, sem validade oficial"></canvas><div class="acoes"><button class="sec" data-a="virar" data-k="${k}">Virar cartão</button><button data-a="print">Imprimir / salvar PDF</button><button class="sec" data-a="img">Salvar imagem</button><button class="sec" data-a="limpa" data-k="${k}">Limpar</button></div></div></div>`);
app.querySelector('form').oninput=e=>{if(e.target.type==='file')return;v[e.target.name]=e.target.value;save(k,v);desenha(k)};
app.querySelector('[type=file]').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image(),u=URL.createObjectURL(f);
i.onload=()=>{const s=Math.min(1,600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);const data=c.toDataURL('image/jpeg',.85);
if(!save('foto-'+k,data))$('#msg').textContent='Foto exibida, mas não foi possível guardá-la.';const n=new Image();n.onload=()=>{foto=n;desenha(k)};n.src=data};
i.onerror=()=>$('#msg').textContent='Não consegui abrir essa foto. Tente JPG ou PNG.';i.src=u};
carregaFoto(k)}
function rota(){verso=false;let r=location.hash.slice(1)||'inicio';if(!views[r]&&!docs[r])r='inicio';
if((r==='perfil'||r==='documentos'||docs[r])&&!logged())views.entrar&&(app.innerHTML=views.entrar());
else docs[r]?editor(r):app.innerHTML=views[r]();
document.querySelectorAll('nav a,.tabs a').forEach(a=>a.hash==='#'+r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
$('#menu').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');scrollTo(0,0)}
app.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
if(a==='entrar'){save('login',true);if(location.hash==='#entrar')location.hash='perfil';else rota()}
if(a==='sair'){save('login',false);location.hash='inicio'}
if(a==='limpar'){termo='';$('#q').value='';rota()}
if(a==='cat'){cat=b.dataset.k;rota()}
if(a==='virar'){verso=!verso;desenha(b.dataset.k);const cv=$('canvas');cv.classList.remove('vira');void cv.offsetWidth;cv.classList.add('vira')}
if(a==='print')print();
if(a==='limpa'){const k=b.dataset.k;try{localStorage.removeItem('g0v-'+k);localStorage.removeItem('g0v-foto-'+k)}catch{}rota()}
if(a==='apagar'&&confirm('Apagar fotos e dados?')){try{Object.keys(localStorage).filter(k=>k.startsWith('g0v-')).forEach(k=>localStorage.removeItem(k))}catch{}location.hash='inicio'}
if(a==='img')$('canvas').toBlob(async bl=>{const f=new File([bl],'modelo-demonstrativo.png',{type:'image/png'});
if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}}else{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download=f.name;l.click()}})};
$('#menuBtn').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#menu').classList.toggle('open'));
$('#busca').onsubmit=e=>{e.preventDefault();termo=$('#q').value.trim();location.hash==='#servicos'?rota():location.hash='servicos'};
$('.tabs').innerHTML=[['inicio','Início','<path d="M3 11l9-8 9 8v10H3z"/>'],['servicos','Serviços','<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>'],['documentos','Documentos',icon.doc],['perfil','Perfil',icon.user]].map(([h,t,i])=>`<a href="#${h}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${t}</a>`).join('');
addEventListener('hashchange',rota);rota();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
