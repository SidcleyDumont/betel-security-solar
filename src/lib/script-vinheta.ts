/**
 * Conduz a apresentação da logo. Roda junto do HTML, sem esperar o React.
 * Sem reprodução (economia de bateria, erro ou rede lenta), mostra o quadro final parado e segue.
 * Qualquer gesto adianta. As classes e os tempos ficam em globals.css.
 */
export const scriptVinheta = `(function(){
var d=document.documentElement,c=document.getElementById("vinheta"),v=c&&c.querySelector("video"),fim=false,timer;
if(d.dataset.entrada!=="sim")return;
var gestos=["wheel","touchmove","keydown","pointerdown"];
function alinhar(){
  var m=document.querySelector(".marca"),l=m&&m.firstElementChild,f=m&&m.parentElement;if(!l)return;
  var w=c.clientWidth,h=c.clientHeight,H=v.dataset.pe?Math.max(h,w*16/9):Math.max(h,w*9/16),k=H*(v.dataset.pe?.7:.86)/611;
  d.style.setProperty("--grande",394*k/l.offsetHeight);
  d.style.setProperty("--px",w/2-2*k-(f.offsetLeft+m.offsetLeft+m.offsetWidth/2)+"px");
  d.style.setProperty("--py",h/2+2*k-m.offsetHeight/2+"px");
}
function seguir(){
  if(fim)return;fim=true;clearTimeout(timer);
  if(c){alinhar();d.dataset.vinheta="fim";delete d.dataset.espera;setTimeout(function(){v.pause();v.removeAttribute("src");v.load()},600)}
}
function parada(){if(fim||!c)return;clearTimeout(timer);c.dataset.parada="sim";timer=setTimeout(seguir,1200)}
function adiantar(){
  gestos.forEach(function(g){removeEventListener(g,adiantar)});seguir();
  requestAnimationFrame(function(){document.getAnimations().forEach(function(a){if(/^(marca-|campo-|menu-|subir|chegar)/.test(a.animationName||""))a.updatePlaybackRate(3.5)})});
}
gestos.forEach(function(g){addEventListener(g,adiantar,{passive:true})});
setTimeout(function(){gestos.forEach(function(g){removeEventListener(g,adiantar)})},12000);
if(!c)return;
d.dataset.vinheta="sim";d.dataset.espera="sim";
if(matchMedia("(max-aspect-ratio: 4/5)").matches&&v.dataset.celular)v.dataset.pe="sim";
v.muted=true;v.addEventListener("ended",seguir);v.addEventListener("error",function(){if(!fim)parada()});
v.src=v.dataset.pe?v.dataset.celular:v.dataset.computador;
var p=v.play();if(p)p.catch(function(){if(!fim)parada()});
timer=setTimeout(function(){if(v.currentTime===0)parada();else timer=setTimeout(seguir,4000)},2500);
})()`;
