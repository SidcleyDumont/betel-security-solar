/**
 * Roda antes da pintura.
 * data-mov: segue o sistema e pode ser trocado pelo visitante.
 * data-entrada: apresentação da logo, uma vez por visita, só no topo da página. Para rever, abra com ?entrada.
 */
export const scriptMovimento = `(function(){var d=document.documentElement,m,v;try{m=localStorage.getItem("movimento");v=sessionStorage.getItem("entrada")}catch(e){}m=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"nao":"sim");d.dataset.mov=m;if(m==="sim"&&!location.hash&&(!v||/[?&]entrada/.test(location.search))){d.dataset.entrada="sim";try{sessionStorage.setItem("entrada","1")}catch(e){}}})()`;
