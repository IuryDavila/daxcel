/* ============================================================
   CONFIGURAÇÃ
   ============================================================ */
var CONFIG = {

  /* >>> 1) SEU WHATSAPP: só números, com 55 + DDD + número. Ex.: 5581992667748 */
  whatsapp: "5581992667748",

  /* >>> 2) HOTMART. Código do produto (final do link do marketplace) */
  hotmartProduto: "A108909806F",

  /* >>> 3) ARQUIVO DA VERSÃO GRÁTIS. Caminho dentro do site ou link externo (Drive etc.) */
  linkGratis: "https://wa.me/5581992667748?text=Oii!%20Queria%20testar%20a%20vers%C3%A3o%20gratis%20do%20D%27axcel%20-%20Insumos",

  /* >>> 4) MENSAGENS que aparecem prontas no WhatsApp */
  msgInteresse: "Olá! Quero conhecer o D’Axcel.",
  msgCompra:    "Olá! Quero comprar o D’Axcel pelo WhatsApp.",

  /* >>> 5) PLANOS. "oferta" = código da oferta criada no Hotmart para ESSE preço
         (Hotmart > Produto > Planos e ofertas > cada oferta tem um código "off=XXXX").
         Deixe "" se ainda não criou: o botão abre o checkout padrão do produto.
         "antes": preço cheio riscado (só use se for real). "" = não mostra. */
  planos: [
    { nome: "Essencial",    preco: "R$ 150", antes: "", nota: "pagamento único", oferta: "1dbmd8xv",
      itens: ["1 computador", "Tutorial em PDF", "Atualizações da versão 1", "Suporte por WhatsApp (30 dias)"] },
    { nome: "Suporte", preco: "R$ 250", antes: "", nota: "pagamento único", oferta: "bdqchlze", destaque: true,
      itens: ["Até 3 computadores", "Implantação de 1 hora por vídeo", "Atualizações da versão 1", "Suporte por WhatsApp (90 dias)"] },
    { nome: "Rede",         preco: "R$ 350", antes: "", nota: "pagamento único", oferta: "7sqdqurs",
      itens: ["Até 5 computadores", "Cadastro inicial dos seus insumos", "Atualizações por 12 meses", "Suporte prioritário (12 meses)"] }
  ],

  /* >>> 6) Selo exibido nos planos. "" = sem selo */
  selo: "Preço de lançamento"
};

/* ============================================================
   A PARTIR DAQUI NÃO PRECISA MEXER
   ============================================================ */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function zap(msg) { return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(msg); }

  /* ----- liga os botões às configurações ----- */
  document.querySelectorAll("[data-zap]").forEach(function (a) {
    a.href = zap(a.dataset.zap === "compra" ? CONFIG.msgCompra : CONFIG.msgInteresse);
    a.target = "_blank"; a.rel = "noopener";
  });
  function checkout(oferta) { return "https://pay.hotmart.com/" + CONFIG.hotmartProduto + (oferta ? "?off=" + oferta : ""); }
  var ofertaPadrao = (CONFIG.planos[0] && CONFIG.planos[0].oferta) || "";
  document.querySelectorAll("[data-comprar]").forEach(function (a) { a.href = checkout(ofertaPadrao); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-gratis]").forEach(function (a) { a.href = CONFIG.linkGratis; a.setAttribute("download", ""); });

  /* ----- planos ----- */
  var box = document.getElementById("planos");
  if (box) box.innerHTML = CONFIG.planos.map(function (p, k) {
    return '<div class="plan rv' + (p.destaque ? " hl" : "") + '"><small>' + (CONFIG.selo || "&nbsp;") + "</small>" +
      "<h3>" + p.nome + '</h3><div class="p">' + (p.antes ? "<s>" + p.antes + "</s> " : "") + p.preco + " <span>" + p.nota + "</span></div><ul>" +
      p.itens.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>" +
      '<a class="btn" data-comprar data-oferta="' + (p.oferta || "") + '" id="hm_plano' + k + '" href="' + checkout(p.oferta) + '" target="_blank" rel="noopener">Comprar agora</a>' +
      '<a class="btn ghost sm" style="margin-top:12px;text-align:center" href="' + zap(CONFIG.msgCompra + " Plano: " + p.nome + ".") + '" target="_blank" rel="noopener">Comprar pelo WhatsApp</a></div>';
  }).join("");

  /* ----- checkout da Hotmart em janela sobreposta (se o script carregar; senão, o link normal abre) ----- */
  var hm = document.createElement("script");
  hm.src = "https://checkout.hotmart.com/lib/hotmart-checkout-elements.js";
  hm.onload = function () {
    try {
      document.querySelectorAll("[data-comprar]").forEach(function (a, n) {
        if (!a.id) a.id = "hm_btn" + n;
        var o = a.dataset.oferta !== undefined ? a.dataset.oferta : ofertaPadrao;
        checkoutElements.init("overlayCheckout", o ? { off: o } : {}).attach("#" + a.id);
      });
    } catch (e) { /* mantém o link normal */ }
  };
  document.head.appendChild(hm);

  /* ----- fumaça discreta (monocromática) ----- */
  var cv = document.getElementById("smoke"), cx = cv.getContext("2d"), W, H, bl = [];
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener("resize", size);
  var tons = [[236, 230, 216], [184, 155, 94], [140, 140, 150]];
  for (var i = 0; i < 6; i++) bl.push({ x: Math.random(), y: Math.random(), r: .3 + Math.random() * .3,
    vx: (Math.random() - .5) * .00016, vy: (Math.random() - .5) * .00012, c: tons[i % 3], a: .018 + Math.random() * .02 });
  (function fumaca() {
    cx.clearRect(0, 0, W, H);
    bl.forEach(function (b) {
      b.x += b.vx; b.y += b.vy; if (b.x < -.2 || b.x > 1.2) b.vx *= -1; if (b.y < -.2 || b.y > 1.2) b.vy *= -1;
      var R = b.r * Math.max(W, H), g = cx.createRadialGradient(b.x * W, b.y * H, 0, b.x * W, b.y * H, R);
      g.addColorStop(0, "rgba(" + b.c + "," + b.a + ")"); g.addColorStop(1, "rgba(" + b.c + ",0)");
      cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    });
    if (!reduce) requestAnimationFrame(fumaca);
  })();

  /* ----- progresso e menu ----- */
  var prog = document.getElementById("prog"), hd = document.getElementById("top");
  function onScroll() {
    var h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
    hd.classList.toggle("sc", h.scrollTop > 20); jornada();
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ----- aparecer ao rolar ----- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* ----- jornada: a tela cresce, some, e a próxima entra de dentro ----- */
  var J = document.getElementById("jornada"), cenas = [].slice.call(J.querySelectorAll(".scene")),
      pts = [].slice.call(document.querySelectorAll("#dots i")), N = cenas.length;
  function ease(t) { return t * t * (3 - 2 * t); }
  function jornada() {
    var r = J.getBoundingClientRect(), tot = J.offsetHeight - innerHeight,
        p = Math.min(1, Math.max(0, -r.top / tot)), cur = 0;
    cenas.forEach(function (s, i) {
      var t = p * (N - 1) - i + 1, sc, op, cap = s.querySelector(".cap");
      if (t < 0) { op = 0; sc = .4; }
      else if (t < 1) { var e = ease(t); op = e; sc = .4 + .6 * e; }
      else if (t < 2 && i < N - 1) { var k = ease(t - 1); op = 1 - k; sc = 1 + k * 3.2; }
      else { op = (i === N - 1 && t >= 1) ? 1 : 0; sc = 1; }
      if (op > .5) cur = i;
      s.style.opacity = op; s.style.transform = "scale(" + sc + ")";
      cap.style.opacity = ((t >= .7 && t < 1.5) || (i === N - 1 && t >= .7)) ? 1 : 0;
    });
    pts.forEach(function (d, k) { d.classList.toggle("on", k === cur); });
  }

  /* ----- abas, contadores e menu ativo ----- */
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("on"); }); t.classList.add("on");
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("on"); });
      document.getElementById(t.dataset.p).classList.add("on");
    });
  });
  var links = document.querySelectorAll(".menu a:not(.btn)"),
      mo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); });
      }, { rootMargin: "-50% 0px -50% 0px" });
  ["porque", "jornada", "gratis", "precos", "faq"].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el); });
  onScroll();
})();
