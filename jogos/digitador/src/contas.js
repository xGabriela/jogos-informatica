/* Contas, medalhas, ranking e cópias. Tudo fica no navegador deste computador. */
var CHAVE='digitador',CORES={verde:['#6cd14f','#4fae3f'],azul:['#69bdf2','#3a8fcb'],rosa:['#f79ab9','#d9648c'],amarelo:['#f9d849','#d9a918'],laranja:['#f9a45a','#d87524'],roxo:['#bb9ff3','#8a68cf'],vermelho:['#f27c70','#c94438'],turquesa:['#62dfca','#2ba996']};
var ITENS={
 nada:['Nada',''],
 bone:['Boné','<path d="M30 9Q29-15 48-15T66 9Z" fill="#e8483c"/><path d="M58 9Q76 3 86 10Q74 16 54 11Z" fill="#b8322a"/>'],
 coroa:['Coroa','<path d="M30 9V-12L39-3 48-16 57-3 66-12V9Z" fill="#f8dc50"/>'],
 laco:['Laço','<path d="M48 0L30-11V11Z" fill="#e85a9b"/><path d="M48 0L66-11V11Z" fill="#e85a9b"/><circle cx="48" cy="0" r="5" fill="#f79ac4"/>'],
 oculos:['Óculos','<g fill="rgba(106,204,236,.35)" stroke-width="4.5"><circle cx="28" cy="19" r="12"/><circle cx="68" cy="19" r="12"/><path d="M40 18Q48 13 56 18" fill="none"/></g>'],
 fone:['Fone','<path d="M10 40Q6-12 48-12T86 40" fill="none" stroke-width="7"/><rect x="2" y="32" width="15" height="24" rx="6" fill="#f7ab4f"/><rect x="79" y="32" width="15" height="24" rx="6" fill="#f7ab4f"/>'],
 palha:['Chapéu','<path d="M32 4Q32-17 48-17T64 4Z" fill="#edc873"/><ellipse cx="48" cy="6" rx="35" ry="6" fill="#edc873"/>']};
function sapo(av){
 av=av||{};var c=CORES[av.cor]||CORES.verde,it=(ITENS[av.item]||ITENS.nada)[1];
 return '<svg viewBox="0 0 96 88" aria-hidden="true"><g stroke="#12343b" stroke-width="3" stroke-linejoin="round"><ellipse cx="17" cy="70" rx="14" ry="10" fill="'+c[1]+'"/><ellipse cx="79" cy="70" rx="14" ry="10" fill="'+c[1]+'"/><path d="M12 56C12 30 28 22 48 22S84 30 84 56C84 74 68 80 48 80S12 74 12 56Z" fill="'+c[0]+'"/><circle cx="28" cy="20" r="14" fill="'+c[0]+'"/><circle cx="68" cy="20" r="14" fill="'+c[0]+'"/><circle cx="28" cy="19" r="8.5" fill="#fff"/><circle cx="68" cy="19" r="8.5" fill="#fff"/></g><ellipse cx="48" cy="65" rx="22" ry="11" fill="#fff" opacity=".6"/><circle cx="30" cy="20" r="4.5" fill="#12343b"/><circle cx="70" cy="20" r="4.5" fill="#12343b"/><path d="M30 43Q48 57 66 43" fill="none" stroke="#12343b" stroke-width="3.5" stroke-linecap="round"/><circle cx="22" cy="44" r="5" fill="#fff" opacity=".45"/><circle cx="74" cy="44" r="5" fill="#fff" opacity=".45"/><g stroke="#12343b" stroke-width="3" stroke-linejoin="round">'+it+'</g></svg>';
}

/* ---- dados ---- */
var CAMPOS=['est','pts','prec','lpm','seq'];
function tem(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function num(v){return typeof v==='number'&&isFinite(v)&&v>0?Math.min(v,1e7):0}
function vazio(){return {digitador:1,turmas:{t1:{nome:'Turma 1',em:0},t2:{nome:'Turma 2',em:0}},contas:{},apagadas:{}}}
/* Aceita só o que o jogo conhece: a cópia vem de um arquivo que qualquer pessoa pode ter mexido. */
function limpa(b){
 var r=vazio();if(!b||typeof b!=='object'||b.digitador!==1)return null;
 ['t1','t2'].forEach(function(t){var x=b.turmas&&b.turmas[t];if(x&&typeof x.nome==='string'&&x.nome.trim())r.turmas[t]={nome:x.nome.trim().slice(0,20),em:num(x.em)}});
 Object.keys(b.contas||{}).forEach(function(id){
  var c=b.contas[id];if(!/^[a-z0-9]{6,24}$/.test(id)||!c||typeof c.apelido!=='string'||!c.apelido.trim())return;
  var av=c.avatar||{},n={apelido:c.apelido.trim().slice(0,14),turma:c.turma==='t2'?'t2':'t1',avatar:{cor:tem(CORES,av.cor)?av.cor:'verde',item:tem(ITENS,av.item)?av.item:'nada'},em:num(c.em),fases:{}};
  Object.keys(c.fases||{}).forEach(function(f){if(!/^[0-2]-\d{1,2}$/.test(f)||!c.fases[f])return;n.fases[f]={};CAMPOS.forEach(function(k){n.fases[f][k]=num(c.fases[f][k])})});
  r.contas[id]=n;
 });
 Object.keys(b.apagadas||{}).forEach(function(id){if(/^[a-z0-9]{6,24}$/.test(id))r.apagadas[id]=1});
 return r;
}
/* Junta b em a. Vale o melhor resultado de cada fase, então juntar duas vezes não soma pontos em dobro. */
function junta(a,b){
 var novas=0,mudou=0;
 ['t1','t2'].forEach(function(t){if(b.turmas[t].em>a.turmas[t].em)a.turmas[t]=b.turmas[t]});
 Object.keys(b.apagadas).forEach(function(id){a.apagadas[id]=1;delete a.contas[id]});
 Object.keys(b.contas).forEach(function(id){
  if(a.apagadas[id])return;var c=b.contas[id],d=a.contas[id];
  if(!d){a.contas[id]=c;novas++;return}
  var antes=JSON.stringify(d);
  if(c.em>d.em){d.apelido=c.apelido;d.turma=c.turma;d.avatar=c.avatar;d.em=c.em}
  Object.keys(c.fases).forEach(function(f){melhor(d,f,c.fases[f])});
  if(JSON.stringify(d)!==antes)mudou++;
 });
 return {novas:novas,mudou:mudou};
}
function melhor(c,f,r){var o=c.fases[f]=c.fases[f]||{};CAMPOS.forEach(function(k){o[k]=Math.max(o[k]||0,r[k]||0)})}
var semSalvar=false;
function ler(){try{return limpa(JSON.parse(localStorage.getItem(CHAVE)))||vazio()}catch(e){return vazio()}}
function muda(f){var d=ler(),r=f(d);try{localStorage.setItem(CHAVE,JSON.stringify(d));semSalvar=false}catch(e){semSalvar=true}return r}
function novoId(){var s='';while(s.length<16)s+=Math.random().toString(36).slice(2);return s.slice(0,16)}
function soma(c,k){return Object.keys(c.fases).reduce(function(t,f){return t+c.fases[f][k]},0)}

/* ---- medalhas: calculadas a partir dos resultados ---- */
function completo(n,ate){return function(c){for(var i=0;i<(ate||NIVEIS[n].fases.length);i++)if(!c.fases[n+'-'+i])return false;return true}}
function alguma(k,v){return function(c){return Object.keys(c.fases).some(function(f){return c.fases[f][k]>=v})}}
var MEDALHAS=[
 ['Primeiro pulo','Termine uma fase',function(c){return Object.keys(c.fases).length>0}],
 ['Mira perfeita','Termine uma fase sem errar',alguma('prec',100)],
 ['Mãos no lugar','Complete da fase F J até a fase sala',completo(0,6)],
 ['Embalo','Acerte 50 letras seguidas',alguma('seq',50)],
 ['Céu estrelado','Ganhe 3 estrelas em 10 fases',function(c){return Object.keys(c.fases).filter(function(f){return c.fases[f].est>=3}).length>=10}],
 ['Dedos velozes','Faça 100 letras por minuto com 90% de precisão',alguma('lpm',100)],
 ['Alfabeto inteiro','Complete o nível Iniciante',completo(0)],
 ['Mestre das palavras','Complete o nível Médio',completo(1)],
 ['Mestre das frases','Complete o nível Avançado',completo(2)]];
function ganhas(c){return MEDALHAS.map(function(m){return !!c&&m[2](c)})}
function medalha(on){return '<svg viewBox="0 0 48 56" aria-hidden="true"><g stroke="#12343b" stroke-width="2.5" stroke-linejoin="round" '+(on?'':'opacity=".45"')+'><path d="M12 2H23L28 24H18Z" fill="'+(on?'#e8483c':'#dfe7e8')+'"/><path d="M36 2H25L20 24H30Z" fill="'+(on?'#f27c70':'#eef3f3')+'"/><circle cx="24" cy="37" r="16" fill="'+(on?'#f8dc50':'#eef3f3')+'"/>'+(on?'<path d="M24 27l3 6.2 6.8.9-5 4.7 1.3 6.8-6.1-3.3-6.1 3.3 1.3-6.8-5-4.7 6.8-.9z" fill="#fff"/>':'')+'</g></svg>'}

/* ---- conta em uso ---- */
var eu=null;
function minha(){return eu?ler().contas[eu]||null:null}
function carrega(id){
 eu=id;var c=minha();if(!c)eu=null;
 resultado=NIVEIS.map(function(n,a){return n.fases.map(function(_,b){return c&&c.fases[a+'-'+b]||null})});
 $('sapoTitulo').innerHTML=$('sapo').innerHTML=sapo(c&&c.avatar);
 nivel=0;while(nivel<2&&resultado[nivel].every(Boolean))nivel++;
}
/* Guarda o resultado e devolve os nomes das medalhas novas */
function guarda(n,f,r){
 if(!eu)return [];
 return muda(function(d){var c=d.contas[eu];if(!c)return [];var a=ganhas(c);melhor(c,n+'-'+f,r);var b=ganhas(c);return MEDALHAS.filter(function(_,i){return b[i]&&!a[i]}).map(function(m){return m[0]})});
}

/* ---- painéis ---- */
var painel=$('painel');
function abre(html,classe){painel.innerHTML='<div class="caixa larga '+(classe||'')+'">'+html+'</div>';if(!painel.open)painel.showModal();painel.querySelector('.caixa').scrollTop=0}
function fecha(){if(painel.open)painel.close();inicio()}
function q(s){return painel.querySelector(s)}
function cada(s,f){[].forEach.call(painel.querySelectorAll(s),f)}
painel.addEventListener('cancel',function(e){e.preventDefault();fecha()});
function abas(d,atual,todos){return '<div class="abas" role="group" aria-label="Turma">'+(todos?['t1','t2','todos']:['t1','t2']).map(function(t){return '<button class="bt'+(t===atual?' forte':'')+'" data-t="'+t+'" aria-pressed="'+(t===atual)+'">'+(t==='todos'?'Todos':esc(d.turmas[t].nome))+'</button>'}).join('')+'</div>'}
function lista(d,t){return Object.keys(d.contas).filter(function(id){return t==='todos'||d.contas[id].turma===t})}
var turmaVista='t1';

function telaContas(){
 var d=ler(),ids=lista(d,turmaVista).sort(function(a,b){return d.contas[a].apelido.localeCompare(d.contas[b].apelido,'pt-BR')});
 abre('<h2>Quem vai jogar?</h2>'+abas(d,turmaVista)+
  '<div class="cartoes">'+ids.map(function(id){var c=d.contas[id];return '<button class="cartao" data-id="'+id+'">'+sapo(c.avatar)+'<span>'+esc(c.apelido)+'</span></button>'}).join('')+'<button class="cartao novo" id="nova"><b aria-hidden="true">+</b><span>Nova conta</span></button></div>'+
  '<div class="acoes entre"><button class="bt" id="prof">Para quem dá aula</button><button class="bt" id="visita">Jogar sem conta</button></div>');
 cada('[data-t]',function(b){b.onclick=function(){turmaVista=b.dataset.t;telaContas();q('[data-t="'+turmaVista+'"]').focus()}});
 cada('[data-id]',function(b){b.onclick=function(){carrega(b.dataset.id);fecha()}});
 q('#nova').onclick=function(){telaNova()};q('#prof').onclick=function(){telaProfessor()};q('#visita').onclick=function(){carrega(null);fecha()};
}
function telaNova(){
 var d=ler(),nomes=Object.keys(CORES),av={cor:sorteia(nomes),item:'nada'},t=turmaVista;
 abre('<h2>Nova conta</h2><form id="form" class="criar"><div class="previa" id="previa"></div><div class="campos"><label>Seu apelido<input id="apelido" maxlength="14" autocomplete="off" spellcheck="false"></label><p class="aviso" id="avisoNome" role="alert"></p>'+
  '<fieldset><legend>Sua turma</legend>'+['t1','t2'].map(function(x){return '<label class="op"><input type="radio" name="turma" value="'+x+'"'+(x===t?' checked':'')+'><span>'+esc(d.turmas[x].nome)+'</span></label>'}).join('')+'</fieldset>'+
  '<fieldset><legend>Cor do sapo</legend>'+nomes.map(function(c){return '<label class="op cor"><input type="radio" name="cor" value="'+c+'"'+(c===av.cor?' checked':'')+'><span style="background:'+CORES[c][0]+'"><em>'+c+'</em></span></label>'}).join('')+'</fieldset>'+
  '<fieldset><legend>Acessório</legend>'+Object.keys(ITENS).map(function(i){return '<label class="op"><input type="radio" name="item" value="'+i+'"'+(i==='nada'?' checked':'')+'><span>'+ITENS[i][0]+'</span></label>'}).join('')+'</fieldset></div>'+
  '<div class="acoes entre"><button type="button" class="bt" id="volta">Voltar</button><button class="bt forte">Criar conta</button></div></form>');
 var pinta=function(){q('#previa').innerHTML=sapo(av)};pinta();q('#apelido').focus();
 q('#form').onchange=function(e){if(e.target.name==='cor'||e.target.name==='item'){av[e.target.name]=e.target.value;pinta()}if(e.target.name==='turma')t=e.target.value};
 q('#volta').onclick=telaContas;
 q('#form').onsubmit=function(e){
  e.preventDefault();var n=q('#apelido').value.trim(),d=ler(),id=novoId();
  var igual=lista(d,t).some(function(x){return d.contas[x].apelido.toLowerCase()===n.toLowerCase()});
  if(!n||igual){q('#avisoNome').textContent=n?'Já existe esse apelido na turma. Escolha outro.':'Escreva um apelido.';q('#apelido').focus();return}
  muda(function(d){d.contas[id]={apelido:n,turma:t,avatar:av,em:Date.now(),fases:{}}});turmaVista=t;
  if(semSalvar){q('#avisoNome').textContent='Este navegador não deixou salvar a conta. Chame quem dá a aula.';return}
  carrega(id);fecha();
 };
}
function telaRanking(t){
 var d=ler(),c=eu&&d.contas[eu];t=t||(c?c.turma:turmaVista);
 var l=lista(d,t).map(function(id){var x=d.contas[id];return {id:id,c:x,pts:soma(x,'pts'),est:soma(x,'est')}}).filter(function(x){return x.pts}).sort(function(a,b){return b.pts-a.pts||b.est-a.est});
 l.forEach(function(x,i){x.pos=i&&l[i-1].pts===x.pts?l[i-1].pos:i+1});
 var v=l.filter(function(x,i){return i<10||x.id===eu});
 abre('<h2>Ranking</h2>'+abas(d,t,true)+(v.length?'<table class="tabela"><thead><tr><th>Lugar</th><th>Jogador</th><th class="n">Estrelas</th><th class="n">Pontos</th></tr></thead><tbody>'+v.map(function(x){return '<tr'+(x.id===eu?' class="eu"':'')+'><td class="pos">'+x.pos+'º</td><td><span class="quem">'+sapo(x.c.avatar)+esc(x.c.apelido)+(t==='todos'?' <small>'+esc(d.turmas[x.c.turma].nome)+'</small>':'')+'</span></td><td class="n">'+x.est+'</td><td class="n">'+x.pts+'</td></tr>'}).join('')+'</tbody></table>':'<p class="vazio">Ninguém pontuou ainda. Termine uma fase para aparecer aqui.</p>')+
  '<p class="nota">Vale a melhor pontuação de cada fase.</p><div class="acoes"><button class="bt forte" id="ok">Fechar</button></div>');
 cada('[data-t]',function(b){b.onclick=function(){telaRanking(b.dataset.t);q('[data-t="'+b.dataset.t+'"]').focus()}});q('#ok').onclick=fecha;
}
function telaMedalhas(){
 var c=minha(),g=ganhas(c);
 abre('<h2>Medalhas</h2>'+(c?'':'<p class="nota">Entre com uma conta para ganhar medalhas.</p>')+'<ul class="medalhas">'+MEDALHAS.map(function(m,i){return '<li class="'+(g[i]?'tem':'')+'">'+medalha(g[i])+'<div><b>'+m[0]+'</b><span>'+(g[i]?'Conquistada':m[1])+'</span></div></li>'}).join('')+'</ul><div class="acoes"><button class="bt forte" id="ok">Fechar</button></div>');
 q('#ok').onclick=fecha;
}
function telaProfessor(msg){
 var d=ler(),ids=Object.keys(d.contas).sort(function(a,b){var x=d.contas[a],y=d.contas[b];return x.turma.localeCompare(y.turma)||x.apelido.localeCompare(y.apelido,'pt-BR')});
 abre('<h2>Para quem dá aula</h2><p class="recado" role="status">'+esc(msg||'')+'</p>'+
  '<section><h3>Juntar os computadores</h3><ol><li>Em cada computador, salve uma cópia no pen drive.</li><li>Em um deles, junte todas as cópias de uma vez.</li><li>Salve uma cópia desse computador e junte nos outros.</li></ol><div class="acoes esq"><button class="bt forte" id="salvar">Salvar cópia</button><button class="bt" id="juntar">Juntar cópias</button><input type="file" id="arq" accept=".json" multiple hidden></div></section>'+
  '<section><h3>Nome das turmas</h3><div class="dupla">'+['t1','t2'].map(function(t,i){return '<label>Turma '+(i+1)+'<input data-turma="'+t+'" maxlength="20" value="'+esc(d.turmas[t].nome).replace(/"/g,'&quot;')+'"></label>'}).join('')+'</div></section>'+
  '<section><h3>Contas neste computador</h3>'+(ids.length?'<table class="tabela"><thead><tr><th>Apelido</th><th>Turma</th><th class="n">Fases</th><th class="n">Pontos</th><th></th></tr></thead><tbody>'+ids.map(function(id){var c=d.contas[id],ap=esc(c.apelido).replace(/"/g,'&quot;');return '<tr data-c="'+id+'"><td><input class="ap" maxlength="14" aria-label="Apelido" value="'+ap+'"></td><td><select aria-label="Turma de '+ap+'">'+['t1','t2'].map(function(t){return '<option value="'+t+'"'+(c.turma===t?' selected':'')+'>'+esc(d.turmas[t].nome)+'</option>'}).join('')+'</select></td><td class="n">'+Object.keys(c.fases).length+'</td><td class="n">'+soma(c,'pts')+'</td><td class="n"><button class="bt apagar">Apagar</button></td></tr>'}).join('')+'</tbody></table>':'<p class="vazio">Nenhuma conta ainda.</p>')+'</section>'+
  '<div class="acoes"><button class="bt forte" id="volta">Voltar</button></div>','prof');
 q('#volta').onclick=function(){if(eu&&!minha())carrega(null);telaContas()};
 q('#salvar').onclick=function(){
  var h=new Date(),z=function(n){return ('0'+n).slice(-2)},a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(ler())],{type:'application/json'}));
  a.download='digitador-'+h.getFullYear()+'-'+z(h.getMonth()+1)+'-'+z(h.getDate())+'-'+z(h.getHours())+z(h.getMinutes())+z(h.getSeconds())+'.json';
  document.body.appendChild(a);a.click();a.remove();q('.recado').textContent='Cópia salva: '+a.download+'. Procure na pasta Downloads.';
 };
 q('#juntar').onclick=function(){q('#arq').click()};
 q('#arq').onchange=function(){
  Promise.all([].map.call(this.files,function(f){return new Promise(function(ok){var r=new FileReader();r.onload=function(){try{ok(limpa(JSON.parse(r.result)))}catch(e){ok(null)}};r.onerror=function(){ok(null)};r.readAsText(f)})})).then(function(bs){
   var bons=bs.filter(Boolean),n=0,m=0;
   muda(function(d){bons.forEach(function(b){var r=junta(d,b);n+=r.novas;m+=r.mudou})});
   telaProfessor(semSalvar?'O navegador não deixou salvar.':(bons.length?'Pronto. Cópias juntadas: '+bons.length+'. Contas novas: '+n+'. Atualizações: '+m+'.':'')+(bs.length>bons.length?' Arquivos que não são do Digitador: '+(bs.length-bons.length)+'.':''));
  });
 };
 cada('[data-turma]',function(i){i.onchange=function(){var v=i.value.trim();if(v)muda(function(d){d.turmas[i.dataset.turma]={nome:v,em:Date.now()}});telaProfessor(v?'Nome da turma salvo.':'')}});
 cada('[data-c]',function(tr){
  var id=tr.dataset.c,ap=tr.querySelector('.ap'),se=tr.querySelector('select'),b=tr.querySelector('.apagar');
  ap.onchange=se.onchange=function(){var v=ap.value.trim();if(!v){ap.value=ler().contas[id].apelido;return}muda(function(d){var c=d.contas[id];c.apelido=v;c.turma=se.value;c.em=Date.now()});q('.recado').textContent='Conta de '+v+' salva.'};
  b.onclick=function(){if(!b.dataset.certeza){b.dataset.certeza=1;b.textContent='Apagar mesmo?';return}var n=ler().contas[id].apelido;muda(function(d){delete d.contas[id];d.apagadas[id]=1});telaProfessor('Conta de '+n+' apagada.')};
 });
}
$('trocar').onclick=function(){var c=minha();if(c)turmaVista=c.turma;telaContas()};
$('verRanking').onclick=function(){telaRanking()};
$('verMedalhas').onclick=telaMedalhas;
