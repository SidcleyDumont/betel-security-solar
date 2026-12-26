/**
 * Conduz a apresentação da logo. Roda junto do HTML, sem esperar o React.
 * Sem reprodução (economia de bateria, erro ou rede lenta), mostra o quadro final parado e segue.
 * Qualquer gesto adianta. As classes e os tempos ficam em globals.css.
 */
export const scriptVinheta = `(function(){
var d=document.documentElement,c=document.getElementById("vinheta"),v=c&&c.querySelector("video"),fim=false,timer;
if(d.dataset.entrada!=="sim")return;
var gestos=["wheel","touchmove","keydown","pointerdown"];
function seguir(){
  if(fim)return;fim=true;clearTimeout(timer);
  if(c){d.dataset.vinheta="fim";delete d.dataset.espera;setTimeout(function(){v.pause();v.removeAttribute("src");v.load()},600)}
}
function parada(){if(fim||!c)return;clearTimeout(timer);c.dataset.parada="sim";timer=setTimeout(seguir,1200)}
function adiantar(){
  gestos.forEach(function(g){removeEventListener(g,adiantar)});seguir();
  requestAnimationFrame(function(){document.getAnimations().forEach(function(a){if(/^(menu-|subir|chegar)/.test(a.animationName||""))a.updatePlaybackRate(3.5)})});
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
