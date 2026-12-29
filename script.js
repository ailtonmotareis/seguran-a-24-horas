// ===== NÚMERO DO WHATSAPP: altere somente aqui (55 + DDD + número) =====
const WHATSAPP = "5511978698668";
// =======================================================================
const $ = s => document.querySelector(s), raiz = document.documentElement;
const link = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;

const modelos = [["01","Bullet com infravermelho","m1"],["02","Bullet Wi-Fi com antena","m2"],["03","Dome","m3"]];
modelos.forEach(([n,tipo,f]) => {
  const fig = (cor,arq) => `<figure><img src="img/${f}-${arq}.webp" loading="lazy" alt="Modelo ${n} ${cor.toLowerCase()}"><figcaption>${cor}</figcaption></figure>`;
  $("#modelos").insertAdjacentHTML("beforeend", `<article class="card"><h3>Modelo ${n}: ${tipo}</h3><div class="par">${fig("Preta","preta")}${fig("Branca","branca")}</div><a class="btn zap" data-msg="Olá! Tenho interesse no Modelo ${n} (${tipo}) e quero um orçamento.">QUERO UM ORÇAMENTO DESTE MODELO</a></article>`);
  ["preta","branca"].forEach(c => {
    $("#modelo").add(new Option(`Modelo ${n} (${tipo}), ${c}`));
    $("#fotos").insertAdjacentHTML("beforeend", `<button type="button"><img src="img/${f}-${c}.webp" loading="lazy" alt="Modelo ${n}, câmera ${c}"></button>`);
  });
});
$("#fotos").insertAdjacentHTML("beforeend", '<button type="button" class="larga"><img src="img/central.webp" loading="lazy" alt="Central de monitoramento"></button>');

const cam = '<path d="M3 7h13v7H3zM16 9l5-2v7l-5-2M7 14v5H3"/>';
[["Instalação de câmeras de segurança","Posicionamento, fixação e configuração para cobrir os pontos importantes.",cam],
["Instalação de câmeras Wi-Fi","Câmeras sem cabo de rede, conectadas à sua internet.",'<path d="M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M9 16.500a5 5 0 016 0M12 20h.01"/>'],
["Sistemas de monitoramento","Várias câmeras reunidas em telas para acompanhar os ambientes.",'<path d="M3 4h18v12H3zM12 4v12M3 10h18M8 21h8M12 16v5"/>'],
["Instalação residencial","Proteção para entradas, garagem, quintal e áreas internas.",'<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>'],
["Instalação comercial","Câmeras para lojas, estoques, escritórios e empresas.",'<path d="M4 10v11h16V10M3 10l2-6h14l2 6zM9 21v-6h6v6"/>'],
["Manutenção de sistemas de segurança","Revisão, ajustes e reparo para o sistema continuar funcionando.",'<path d="M14.500 6a4 4 0 005 5L11 19.500a2.100 2.100 0 01-3-3L16.500 8M14.500 6a4 4 0 015-3l-2.500 3 2 2 3-2.500"/>']
].forEach(([t,d,i]) => $("#lista").insertAdjacentHTML("beforeend", `<article class="serv"><svg viewBox="0 0 24 24">${i}</svg><h3>${t}</h3><p>${d}</p></article>`));

document.querySelectorAll(".zap").forEach(a => { a.href = link(a.dataset.msg); a.target = "_blank"; a.rel = "noopener"; });
$(".fone").textContent = "WhatsApp: " + WHATSAPP.slice(2).replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
$("#ano").textContent = new Date().getFullYear();

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("aberto"));
$("nav").onclick = e => { if (e.target.closest("a")) $("nav").classList.remove("aberto"); };
$("#fotos").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = b.firstChild; $("#zoom img").src = i.src; $("#zoom img").alt = i.alt; $("#zoom").showModal(); };
$("#zoom").onclick = () => $("#zoom").close();

$("#enviar").onclick = () => {
  const f = $("#form"); if (!f.reportValidity()) return;
  const url = link("*Pedido de orçamento (site)*\n\n" + [...new FormData(f)].map(([k,v]) => `*${k}:* ${v.trim()}`).join("\n"));
  $("#reserva").href = url; $("#aviso").hidden = false;
  window.open(url, "_blank");
};
$("#form").onsubmit = e => e.preventDefault();

// Abertura: a rolagem só é liberada quando o vídeo termina
const v = $("#video"), intro = $("#intro"), conteudo = [$("header"), $("main"), $("footer")];
let travado = true;
history.scrollRestoration = "manual";
raiz.classList.add("travado"); conteudo.forEach(e => e.inert = true); scrollTo(0,0);
const barrar = e => { if (travado) e.preventDefault(); };
["wheel","touchmove"].forEach(t => addEventListener(t, barrar, {passive:false}));
addEventListener("keydown", e => { if (travado && !e.target.closest("button") && [" ","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"].includes(e.key)) e.preventDefault(); });
addEventListener("scroll", () => { if (travado && scrollY) scrollTo(0,0); });

function liberar(){
  if (!travado) return;
  travado = false; v.pause(); intro.classList.add("fim");
  raiz.classList.remove("travado"); conteudo.forEach(e => e.inert = false);
}
const tocar = () => v.play().then(() => $("#tocar").hidden = true).catch(() => $("#tocar").hidden = false);
v.addEventListener("ended", liberar);
v.addEventListener("error", liberar); // se o arquivo falhar, o visitante não fica preso
$("#tocar").onclick = tocar;
$("#pular").onclick = liberar;
document.addEventListener("visibilitychange", () => { if (travado && !document.hidden) tocar(); });
tocar();
