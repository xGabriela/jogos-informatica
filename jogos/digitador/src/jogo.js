(function(){
'use strict';
/*TEXTOS*/
var $=function(id){return document.getElementById(id)};
var DEDOS={
 LP:['minimo','o dedo mínimo esquerdo'],LR:['anelar','o dedo anelar esquerdo'],LM:['medio','o dedo médio esquerdo'],LI:['indicador','o dedo indicador esquerdo'],
 RI:['indicador','o dedo indicador direito'],RM:['medio','o dedo médio direito'],RR:['anelar','o dedo anelar direito'],RP:['minimo','o dedo mínimo direito'],
 T:['polegar','um dos polegares']};
function cor(d){return 'var(--'+DEDOS[d][0]+')'}

/* Teclado ABNT2: [código físico, rótulo, dedo, largura, rótulo de cima] */
var LINHAS=[
 [['Backquote',"'",'LP',1,'"'],['Digit1','1','LP',1,'!'],['Digit2','2','LR',1,'@'],['Digit3','3','LM',1,'#'],['Digit4','4','LI',1,'$'],['Digit5','5','LI',1,'%'],['Digit6','6','RI',1,'¨'],['Digit7','7','RI',1,'&'],['Digit8','8','RM',1,'*'],['Digit9','9','RR',1,'('],['Digit0','0','RP',1,')'],['Minus','-','RP',1,'_'],['Equal','=','RP',1,'+'],['Backspace','Apagar','RP',2]],
 [['Tab','Tab','LP',1.5],['KeyQ','Q','LP',1],['KeyW','W','LR',1],['KeyE','E','LM',1],['KeyR','R','LI',1],['KeyT','T','LI',1],['KeyY','Y','RI',1],['KeyU','U','RI',1],['KeyI','I','RM',1],['KeyO','O','RR',1],['KeyP','P','RP',1],['BracketLeft','´','RP',1,'`'],['BracketRight','[','RP',1,'{'],['Enter','Enter','RP',1.5]],
 [['CapsLock','Caps','LP',1.75],['KeyA','A','LP',1],['KeyS','S','LR',1],['KeyD','D','LM',1],['KeyF','F','LI',1],['KeyG','G','LI',1],['KeyH','H','RI',1],['KeyJ','J','RI',1],['KeyK','K','RM',1],['KeyL','L','RR',1],['Semicolon','Ç','RP',1],['Quote','~','RP',1,'^'],['Backslash',']','RP',1,'}']],
 [['ShiftLeft','Shift','LP',1.25],['IntlBackslash','\\','LP',1,'|'],['KeyZ','Z','LP',1],['KeyX','X','LR',1],['KeyC','C','LM',1],['KeyV','V','LI',1],['KeyB','B','LI',1],['KeyN','N','RI',1],['KeyM','M','RI',1],['Comma',',','RM',1,'<'],['Period','.','RR',1,'>'],['Slash',';','RP',1,':'],['IntlRo','/','RP',1,'?'],['ShiftRight','Shift','RP',1.75]],
 [['ControlLeft','Ctrl','',1.5],['MetaLeft','Win','',1.25],['AltLeft','Alt','',1.25],['Space','espaço','T',7],['AltRight','Alt Gr','',1.25],['ContextMenu','Menu','',1.25],['ControlRight','Ctrl','',1.5]]
];
var TECLAS={},POR_LETRA={' ':'Space'},COM_SHIFT={};
(function(){
 var U=52,s='';
 LINHAS.forEach(function(l,r){var x=0;l.forEach(function(k){
  var w=k[3]*U-5,X=x*U+2,Y=r*U+2,h=U-5,c=k[0],mod=k[1].length>1&&c!=='Space';
  TECLAS[c]={rotulo:k[1],dedo:k[2]};
  if(k[1].length===1)POR_LETRA[k[1].toLowerCase()]=c;if(k[4])COM_SHIFT[k[4]]=c;
  s+='<g class="tecla'+(mod?' mod':'')+'" id="t-'+c+'"'+(k[2]?' style="--dedo:'+cor(k[2])+'"':'')+'>';
  if(c==='Enter'){var a=X+.25*U,b=X+w;s+='<path class="base" stroke-linejoin="round" d="M'+X+' '+Y+'H'+b+'V'+(Y+U+h)+'H'+a+'V'+(Y+h)+'H'+X+'Z"/>'}
  else s+='<rect class="base" x="'+X+'" y="'+Y+'" width="'+w+'" height="'+h+'" rx="9"/>';
  if(k[2]&&!mod)s+='<rect class="cor" x="'+(X+7)+'" y="'+(Y+h-10)+'" width="'+(w-14)+'" height="5" rx="2.5"/>';
  if(k[4])s+='<text x="'+(X+9)+'" y="'+(Y+17)+'" font-size="14">'+esc(k[4])+'</text><text x="'+(X+w-10)+'" y="'+(Y+33)+'" text-anchor="end" font-size="20">'+esc(k[1])+'</text>';
  else s+='<text x="'+(X+w/2)+'" y="'+(Y+(mod||c==='Space'?28:31))+'" text-anchor="middle" font-size="'+(mod||c==='Space'?15:25)+'">'+esc(k[1])+'</text>';
  if(c==='KeyF'||c==='KeyJ')s+='<rect x="'+(X+w/2-8)+'" y="'+(Y+h-14)+'" width="16" height="3" rx="1.5" style="fill:var(--tinta);stroke:none"/>';
  s+='</g>';x+=k[3]});});
 $('teclado').innerHTML='<svg viewBox="0 0 780 262" role="img" aria-label="Teclado ABNT2">'+s+'</svg>';
})();
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* Passos para escrever um caractere: á = ´ e depois A; A maiúsculo = Shift + A */
var ACENTOS={'\u0301':['BracketLeft',false,'´'],'\u0300':['BracketLeft',true,'`'],'\u0303':['Quote',false,'~'],'\u0302':['Quote',true,'^']};
function passos(c){
 if(c==='ç'||c==='Ç')return [{k:'Semicolon',s:c==='Ç',c:c}];
 var n=c.normalize('NFD');
 if(n.length===2&&ACENTOS[n[1]]){var a=ACENTOS[n[1]];return [{k:a[0],s:a[1],c:a[2],morto:true}].concat(passos(n[0]))}
 if(COM_SHIFT[c])return [{k:COM_SHIFT[c],s:true,c:c}];
 var m=c.toLowerCase();return [{k:POR_LETRA[m],s:m!==c,c:c}];
}
function shiftDe(k){return TECLAS[k].dedo[0]==='L'?['ShiftRight','RP','direita']:['ShiftLeft','LP','esquerda']}

/* Mãos vistas de cima: base x,y, ponta x,y, grossura */
var FORMA={P:[60,196,30,108,36],R:[96,176,78,58,40],M:[137,172,133,34,42],I:[176,180,188,62,41],T:[172,246,236,180,42]};
var PALMA='M44 190Q44 160 76 160H168Q196 160 198 190L200 236Q196 284 160 292H86Q50 286 46 240Z';
var REPOUSO={LP:'A',LR:'S',LM:'D',LI:'F',RI:'J',RM:'K',RR:'L',RP:'Ç'};
function desenhaMao(lado,ativos,forte){
 var dir=lado==='R',fx=function(x){return dir?260-x:x},linhas='',cheias='',textos='';
 function ln(f,c,w){return '<line x1="'+f[0]+'" y1="'+f[1]+'" x2="'+f[2]+'" y2="'+f[3]+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
 'PRMIT'.split('').forEach(function(q){
  var id=q==='T'?'T':lado+q,f=FORMA[q],on=id in ativos;
  linhas+=ln(f,'var(--tinta)',f[4]+(on&&forte?12:6));
  cheias+=ln(f,on?cor(id):'#fff',f[4]);
  if(on)textos+='<text x="'+fx(f[2])+'" y="'+(f[3]+9)+'" text-anchor="middle" font-size="27">'+esc(ativos[id])+'</text>';
 });
 var g=dir?' transform="translate(260 0) scale(-1 1)"':'';
 return '<svg viewBox="0 0 260 296" role="img" aria-label="Mão '+(dir?'direita':'esquerda')+'"><g class="dedo"'+g+'><path d="'+PALMA+'" fill="none" stroke="var(--tinta)" stroke-width="6"/>'+linhas+cheias+'<path d="'+PALMA+'" fill="#fff"/></g>'+textos+'<text x="'+(dir?138:122)+'" y="250" text-anchor="middle" font-size="19" style="font-weight:600">'+(dir?'direita':'esquerda')+'</text></svg>';
}
function maos(a,forte){$('maoE').innerHTML=desenhaMao('L',a,forte);$('maoD').innerHTML=desenhaMao('R',a,forte)}

/* Desenhos */
var FOLHA='<path class="corpo" stroke="#12343b" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round" d="M88 27L106 20C116 34 116 54 100 66C78 82 40 82 19 66C0 51 2 28 22 16C42 4 72 3 93 11Z"/>';
function estrelas(n){var s='';for(var i=0;i<3;i++)s+='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="'+(i<n?'on':'off')+'" stroke="#12343b" stroke-width="1.6" stroke-linejoin="round" d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5 1.3-7.1L1.8 9.2l7.1-.9z"/></svg>';return '<span class="est" role="img" aria-label="'+n+' de 3 estrelas">'+s+'</span>'}
(function(){var s='';for(var y=0;y<9;y++)for(var x=0;x<13;x++)s+='<path d="M'+(x*130+(y%2)*65)+' '+(y*62+30)+'q14 -9 28 0t28 0"/>';$('ondas').innerHTML='<g fill="none" stroke="#3aa5a6" stroke-width="4" stroke-linecap="round">'+s+'</g>'})();

function sorteia(a){return a[Math.floor(Math.random()*a.length)]}
function tira(lista,n){var p=lista.slice(),r=[];while(r.length<n&&p.length)r.push(p.splice(Math.floor(Math.random()*p.length),1)[0]);return r.join(' ')}
function texto(n,i){
 var f=NIVEIS[n].fases[i];
 if(f.palavras)return tira(f.palavras,f.quantas||8);
 if(f.frases)return tira(f.frases,f.quantas||3);
 var a=f.novas.split(''),antes=NIVEIS[n].fases.slice(0,i).map(function(x){return x.novas||''}).join('').split('').filter(Boolean),t='';
 a.forEach(function(c){t+=c+c+c});t+=a.join('')+a.join('');
 while(t.length<26){var c=sorteia(antes.length&&Math.random()<.45?antes:a);if(t.slice(-2)!==c+c)t+=c}
 return t;
}

/* Som (começa desligado) */
var som=false,ac=null;
function toca(f1,f2,d){if(!som)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
$('som').onclick=function(){som=!som;this.textContent=som?'Som ligado':'Som desligado';this.setAttribute('aria-pressed',som);toca(300,620,.12);this.blur()};

/* Jogo */
var J=null,nivel=0,resultado=NIVEIS.map(function(n){return n.fases.map(function(){return null})}),calmo=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function mostra(tela){$('inicio').hidden=$('marca').hidden=$('menu').hidden=tela!=='inicio';$('travessia').hidden=$('placar').hidden=$('sair').hidden=tela!=='jogo'}
function dica(html,d,errou){$('dica').innerHTML=html;$('dica').className='dica'+(errou?' errou':'');if(d)$('dica').style.setProperty('--dedo',cor(d))}
function limpaTeclas(q){[].forEach.call(document.querySelectorAll('.tecla.'+q),function(t){t.classList.remove(q)})}

function inicio(){
 J=null;mostra('inicio');$('fim').hidden=$('pausa').hidden=true;limpaTeclas('ativa');limpaTeclas('erro');
 var N=NIVEIS[nivel],res=resultado[nivel],prox=0;while(prox<res.length&&res[prox])prox++;
 $('niveis').innerHTML=NIVEIS.map(function(n,i){return '<button class="bt'+(i===nivel?' forte':'')+'" aria-pressed="'+(i===nivel)+'">'+n.nome+'</button>'}).join('');
 [].forEach.call($('niveis').children,function(b,i){b.onclick=function(){nivel=i;inicio();$('niveis').children[i].focus()}});
 $('sub').textContent=N.sub;$('fases').className='fases '+(N.letras?'sete':'cinco');
 $('fases').innerHTML=N.fases.map(function(f,i){return '<li><button class="fase'+(i===prox?' proxima':'')+'" aria-label="Fase '+(i+1)+': '+esc(f.nome)+'"><svg class="f" viewBox="0 0 116 82" preserveAspectRatio="none">'+FOLHA+'</svg><b>'+esc(f.nome)+'</b>'+estrelas(res[i]?res[i].est:0)+'</button></li>'}).join('');
 [].forEach.call($('fases').querySelectorAll('button'),function(b,i){b.onclick=function(){comeca(i)}});
 dica('Apoie os dedos assim. O F e o J têm uma marquinha para você achar sem olhar.');
 'ASDFJKL'.split('').forEach(function(l){$('t-Key'+l).classList.add('ativa')});$('t-Semicolon').classList.add('ativa');
 maos(REPOUSO);
 var c=minha();$('trocar').textContent=c?c.apelido+' (trocar)':'Entrar';
}
function comeca(i){
 var t=texto(nivel,i),letras=!!NIVEIS[nivel].letras;
 /* cada folha guarda o trecho [de, até) do texto */
 var trechos=[],de=0;
 if(letras)t.split('').forEach(function(c,n){trechos.push([n,n+1])});
 else t.split(' ').forEach(function(p){var ate=Math.min(de+p.length+1,t.length);trechos.push([de,ate]);de=ate});
 J={fase:i,t:t,letras:letras,trechos:trechos,folha:0,pos:0,passo:0,morto:false,acertos:0,erros:0,seq:0,maior:0,pontos:0,ms:0,desde:null,parado:false,fim:false};
 $('fim').hidden=$('pausa').hidden=true;mostra('jogo');limpaTeclas('ativa');limpaTeclas('erro');
 var s=umaFolha('feita','',104),x=0;J.x=[0];var ant=104;
 trechos.forEach(function(q){
  var p=t.slice(q[0],q[1]),larg=letras?104:Math.max(120,p.length*25+66),dentro='';
  if(letras)dentro=p===' '?'espaço':esc(p.toUpperCase());
  else dentro=p.split('').map(function(c){return '<i>'+(c===' '?'&nbsp;':esc(c))+'</i>'}).join('');
  x+=ant/2+larg/2+24;ant=larg;J.x.push(x);
  s+=umaFolha(letras?(p===' '?'esp':''):'palavra',dentro,larg);
 });
 $('trilha').innerHTML=s;J.f=$('trilha').children;
 if(document.activeElement)document.activeElement.blur();
 arruma();alvo();placar();
}
function umaFolha(classe,dentro,larg){return '<div class="folha '+classe+'" style="width:'+larg+'px;margin-left:'+(-larg/2)+'px"><svg viewBox="0 0 116 82" preserveAspectRatio="none">'+FOLHA+'</svg><span>'+dentro+'</span></div>'}
function yDe(i){return Math.sin(i*1.9)*18}
function arruma(){
 if(!J)return;var h=$('rio').clientHeight,w=$('rio').clientWidth,meio=h*.63;
 for(var i=0;i<J.f.length;i++){J.f[i].style.left=J.x[i]+'px';J.f[i].style.top=meio+yDe(i)+'px'}
 J.x0=Math.min(w*(J.letras?.32:.2),420);J.meio=meio;segue();
}
function segue(){$('trilha').style.transform='translateX('+(J.x0-J.x[J.folha])+'px)';$('sapo').style.left=J.x0+'px';$('sapo').style.top=J.meio+yDe(J.folha)+'px'}
function alvo(){
 limpaTeclas('ativa');
 var c=J.t[J.pos],ps=passos(c),p=ps[J.passo],d=TECLAS[p.k].dedo,el=J.f[J.folha+1],a={};
 el.classList.add('alvo');el.style.setProperty('--dedo',cor(d));$('t-'+p.k).classList.add('ativa');
 a[d]=d==='T'?'':(p.s&&COM_SHIFT[p.c]?p.c:TECLAS[p.k].rotulo);
 if(p.s){var sh=shiftDe(p.k);$('t-'+sh[0]).classList.add('ativa');a[sh[1]]=''}
 if(!J.letras){var is=el.querySelectorAll('i'),n=J.pos-J.trechos[J.folha][0];for(var i=0;i<is.length;i++)is[i].className=i<n?'foi':i===n?'agora':''}
 maos(a,true);instrui(false,'');
}
function nomeTecla(c){return c===' '?'espaço':c===','?', (vírgula)':c==='.'?'. (ponto)':esc(c)}
function instrui(erro,antes){
 var c=J.t[J.pos],ps=passos(c),p=ps[J.passo],d=TECLAS[p.k].dedo,h='',nome=nomeTecla(TECLAS[p.k].rotulo==='espaço'?' ':p.s&&COM_SHIFT[p.c]?p.c:TECLAS[p.k].rotulo);
 if(ps.length>1)h=J.passo?'Agora ':'Para fazer '+esc(c)+', primeiro ';else h=erro?'Procure ':'Aperte ';
 if(ps.length>1&&!J.passo||ps.length>1)h+='aperte ';
 if(p.s)h+='<b>'+nome+'</b> segurando o Shift da '+shiftDe(p.k)[2]+'.';
 else h+='<b>'+nome+'</b> com '+DEDOS[d][1]+'.';
 dica((antes||'')+h,d,erro);
}
function placar(){$('pAc').textContent=J.acertos;$('pEr').textContent=J.erros;$('pSq').textContent=J.seq;$('pPt').textContent=J.pontos}
function relogio(liga){if(!J)return;var n=performance.now();if(liga){if(J.desde===null)J.desde=n}else if(J.desde!==null){J.ms+=n-J.desde;J.desde=null}}

document.addEventListener('keydown',function(e){
 if(!J||J.fim)return;
 if(e.key==='Escape'){inicio();return}
 if(J.parado){e.preventDefault();return}
 if(e.ctrlKey&&!e.altKey||e.metaKey||e.key==='Tab'||/^F\d+$/.test(e.key))return;
 if(e.target.tagName==='BUTTON'&&(e.key==='Enter'||e.key===' '))return;
 if(/^(Shift|Control|Alt|AltGraph|CapsLock|NumLock|ContextMenu)$/.test(e.key))return;
 e.preventDefault();if(e.repeat)return;
 relogio(true);limpaTeclas('erro');
 var c=J.t[J.pos],ps=passos(c),p=ps[J.passo],vinhaMorto=J.morto,ok;
 J.morto=e.key==='Dead';
 if(p.morto)ok=e.code===p.k&&e.shiftKey===p.s&&!/^[\[\]'"{]$/.test(e.key)||e.key===c;
 else if(NIVEIS[nivel].letras)ok=e.key.toLowerCase()===p.c;
 else ok=e.key===p.c||e.key===c||(vinhaMorto||J.passo>0)&&e.code===p.k&&(e.shiftKey!==e.getModifierState('CapsLock'))===p.s;
 if(ok&&p.morto&&e.key!==c){J.passo=1;alvo()}
 else if(ok)acertou();
 else errou(p,e);
 placar();
});
function acertou(){
 J.acertos++;J.seq++;J.maior=Math.max(J.maior,J.seq);J.pontos+=J.seq>10?15:10;J.pos++;J.passo=0;
 var pulou=J.pos===J.trechos[J.folha][1];
 if(pulou){
  var el=J.f[J.folha+1];el.classList.remove('alvo');el.classList.add('feita');
  var dx=J.x[J.folha+1]-J.x[J.folha];J.folha++;segue();
  if(!calmo&&$('sapo').animate)$('sapo').animate([{transform:'translateX('+(-dx*.7)+'px)'},{transform:'translate('+(-dx*.35)+'px,-62px) scale(.94,1.1)',offset:.5},{transform:'none'}],{duration:J.letras?210:320,easing:'ease-out'});
 }
 if(pulou||J.letras)toca(300,620,.12);else toca(420,470,.05);
 if(J.pos===J.t.length)termina();else alvo();
}
function errou(p,e){
 J.erros++;J.seq=0;J.passo=0;alvo();
 var el=J.f[J.folha+1];el.classList.remove('treme');void el.offsetWidth;el.classList.add('treme');toca(190,110,.18);
 var t=$('t-'+e.code),caps=e.getModifierState('CapsLock'),antes='';
 if(t&&(e.code!==p.k))t.classList.add('erro');
 if(e.code===p.k){
  if(caps&&/[a-zç]/i.test(p.c))antes='O Caps Lock está ligado. ';
  else if(e.shiftKey&&!p.s)antes='Solte o Shift. ';
  else if(e.shiftKey===p.s){dica('O Windows não está usando o teclado ABNT2. Chame a professora ou o professor.',null,true);return}
 }else if(TECLAS[e.code])antes='Essa é a tecla '+esc(TECLAS[e.code].rotulo)+'. ';
 instrui(true,antes);
}
function termina(){
 relogio(false);J.fim=true;limpaTeclas('ativa');
 var prec=Math.round(100*J.acertos/(J.acertos+J.erros)),est=prec>=95?3:prec>=85?2:1,lpm=Math.round((J.acertos-1)/Math.max(J.ms/60000,.001)),ult=J.fase===NIVEIS[nivel].fases.length-1;
 var r=resultado[nivel][J.fase];resultado[nivel][J.fase]={est:Math.max(est,r?r.est:0)};
 $('fimTitulo').textContent=['Você atravessou!','Muito bem!','Excelente!'][est-1];
 var medalhas=guarda(nivel,J.fase,{est:est,pts:J.pontos,prec:prec,lpm:prec>=90?lpm:0,seq:J.maior});
 $('fimMed').hidden=!medalhas.length;$('fimMed').innerHTML=medalha(true)+'<span>'+(medalhas.length>1?'Novas medalhas: ':'Nova medalha: ')+medalhas.join(', ')+'</span>';
 $('fimDica').textContent=est===3?(ult?'Você chegou ao fim do nível '+NIVEIS[nivel].nome+'.':'Pronto para a próxima fase?'):'Digite com calma. Acertar vale mais que correr.';
 $('fimEst').innerHTML=estrelas(est);
 $('rPt').textContent=J.pontos;$('rPr').textContent=prec+'%';$('rEr').textContent=J.erros;$('rSq').textContent=J.maior;$('rVe').textContent=lpm+' letras por minuto';
 $('seguinte').textContent=ult?(nivel<NIVEIS.length-1?'Próximo nível':'Ver as fases'):'Próxima fase';
 var essa=J;setTimeout(function(){if(J!==essa)return;$('fim').hidden=false;setTimeout(function(){if(J===essa)$('seguinte').focus()},500)},450);
}
$('seguinte').onclick=function(){if(J.fase<NIVEIS[nivel].fases.length-1)comeca(J.fase+1);else{if(nivel<NIVEIS.length-1)nivel++;inicio()}};
$('repetir').onclick=function(){comeca(J.fase)};
$('fases2').onclick=$('sair').onclick=inicio;
window.addEventListener('blur',function(){if(J&&!J.fim&&J.pos){relogio(false);J.parado=true;$('pausa').hidden=false}});
$('continuar').onclick=function(){J.parado=false;$('pausa').hidden=true;this.blur();if(J.pos)relogio(true)};
window.addEventListener('resize',arruma);
/*CONTAS*/
carrega(null);inicio();telaContas();
})();
