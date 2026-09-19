/* ============================================================
   Gabriel Mota — comportamento
   Nada aqui é obrigatório para o conteúdo aparecer: se o JS
   falhar, a página continua legível e navegável.
   ============================================================ */

// Dados dos projetos usados pelo lightbox.
// Campos vazios somem sozinhos da tela.
window.GM_PROJETOS = [
  {
    title: "Clube do Livro — Plataforma de Assinatura",
    description: "Página de vendas animada para uma plataforma de assinatura de livros.",
    category: "Projeto cliente · Página de vendas",
    tags: ["Animações", "Página de vendas", "HTML5", "CSS", "JavaScript"],
    url: "https://clubedoslivros.vercel.app/",
    repo: "https://github.com/gpm0x/clubedoslivros",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/clubedolivro.webp"]
  },
  {
    title: "DIETAI",
    description: "Página de vendas moderna para o DIETAI, desenvolvida com React, TypeScript e Tailwind CSS, focada em performance e conversão.",
    category: "Página de vendas",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://dietai-pearl.vercel.app/",
    repo: "https://github.com/gpm0x/DIETAI-SITE",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/dietal.webp"]
  },
  {
    title: "Livia Tupinambá",
    description: "Loja virtual desenvolvida na plataforma Yampi com tema customizado, design responsivo e foco na experiência de compra.",
    category: "E-commerce",
    tags: ["Yampi", "Tema customizado", "E-commerce"],
    url: "https://liviatupinamba.com.br",
    repo: "",
    ano: "",
    images: ["assets/images/portfolio/thumbs/ecommerce.webp"]
  },
  {
    title: "Portfólio Eliel Nicolas",
    description: "Portfólio profissional em React, TypeScript e Tailwind CSS, com foco em apresentação de projetos e experiência do usuário.",
    category: "Portfólio",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://elielnicolas.vercel.app/",
    repo: "https://github.com/gpm0x/elielnicolas",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/elielnicolas.png"]
  },
  {
    title: "GlobalBank",
    description: "Site institucional moderno para empresa do setor financeiro, desenvolvido com React, TypeScript e Tailwind CSS.",
    category: "Site institucional",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://globalbankai.vercel.app/",
    repo: "https://github.com/gpm0x/globalbank",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/globalbank.webp"]
  },
  {
    title: "Shadows",
    description: "Website corporativo desenvolvido com tecnologias modernas, oferecendo alta performance e visual profissional.",
    category: "Site institucional",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    url: "https://shadows-esports.vercel.app/",
    repo: "https://github.com/gpm0x/shadows-esports",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/shadows.webp"]
  },
  {
    title: "Landing Page Neymar",
    description: "Landing page inspirada no atleta Neymar, com narrativa visual forte e foco em impacto.",
    category: "Landing page",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://neymarsantos.vercel.app/",
    repo: "https://github.com/gpm0x/neymarsantos",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/neymar.png"]
  },
  {
    title: "Homem Aranha",
    description: "Landing page para divulgação do filme Homem Aranha, desenvolvida com animações interativas.",
    category: "Landing page",
    tags: ["HTML", "CSS", "JavaScript", "GSAP"],
    url: "https://spiderman-cyan.vercel.app/",
    repo: "https://github.com/gpm0x/spiderman",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/spiderman.png"]
  },
  {
    title: "João Adibe",
    description: "Landing page de apresentação pessoal, construída para conversão.",
    category: "Landing page",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://joaoadibe.vercel.app/",
    repo: "https://github.com/gpm0x/Jo-oAdibe",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/joaoAdibe.png"]
  },
  {
    title: "Augusto Tattoo",
    description: "Landing page para um cliente tatuador, com o objetivo de apresentar o serviço e o portfólio.",
    category: "Landing page · Cliente",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://augustotattoo.vercel.app/",
    repo: "https://github.com/gpm0x/augustotattoo",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/augusto.webp"]
  },
  {
    title: "Eliel Consultoria",
    description: "Página de vendas moderna e minimalista, com o objetivo de apresentar o produto do cliente.",
    category: "Página de vendas",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    url: "https://elielconsultoria.vercel.app",
    repo: "https://github.com/gpm0x/elielconsultoria",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/paginadevendas.webp"]
  },
  {
    title: "Lebron James",
    description: "Website moderno e minimalista com foco em apresentação visual e alta performance.",
    category: "Website",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://lebronjames-bay.vercel.app/",
    repo: "https://github.com/gpm0x/lebronjames",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/lebronjames.webp"]
  },
  {
    title: "Monster Mango Louco",
    description: "Landing page vibrante e dinâmica inspirada no energético Monster Mango Louco.",
    category: "Landing page",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "https://monster-mangolouco.vercel.app",
    repo: "https://github.com/gpm0x/monster_mangolouco",
    ano: "2026",
    images: ["assets/images/portfolio/thumbs/monstermango.webp"]
  }
];

(function () {
  "use strict";

  var reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Número que RECEBE as mensagens do formulário de contato.
  // Formato: DDI + DDD + número, só dígitos. Mantenha o nome WHATSAPP_NUMBER.
  var WHATSAPP_NUMBER = "5511966456376";

  // Avisa o trinco do <head> que o JS chegou — ele para de contar os 2,5s.
  document.documentElement.dataset.jsPronto = "1";

  /* ---------- Loader ---------- */
  (function loader() {
    var el = document.getElementById("loader");
    if (!el) return;
    var barra = el.querySelector(".loader-bar span");
    var pct = el.querySelector("[data-pct]");
    var n = 0;

    function fechar() {
      if (!el.isConnected) return;
      el.classList.add("pronto");
      document.body.classList.remove("is-locked");
      var hero = document.querySelector(".hero");
      if (hero) hero.classList.add("dentro");
      window.setTimeout(function () {
        el.remove();
      }, 700);
    }

    if (reduzido) {
      fechar();
      return;
    }

    document.body.classList.add("is-locked");
    var timer = window.setInterval(function () {
      n = Math.min(100, n + Math.random() * 18);
      if (barra) barra.style.width = n + "%";
      if (pct) pct.textContent = String(Math.round(n));
      if (n >= 100) {
        window.clearInterval(timer);
        window.setTimeout(fechar, 280);
      }
    }, 120);

    // Trava de segurança: nunca deixa o loader preso.
    window.setTimeout(function () {
      window.clearInterval(timer);
      fechar();
    }, 3200);
  })();

  /* ---------- Header: esconde ao descer, volta ao subir ---------- */
  (function header() {
    var head = document.querySelector(".site-header");
    if (!head) return;
    var ultimo = 0;

    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        head.classList.toggle("escondido", y > 400 && y > ultimo);
        ultimo = y;
      },
      { passive: true }
    );
  })();

  /* ---------- Menu mobile ---------- */
  (function drawer() {
    var abre = document.querySelector(".nav-toggle");
    var painel = document.getElementById("drawer");
    if (!abre || !painel) return;
    var fecha = painel.querySelector(".drawer-close");

    function alternar(estado) {
      painel.classList.toggle("aberto", estado);
      abre.setAttribute("aria-expanded", estado ? "true" : "false");
      document.body.classList.toggle("is-locked", estado);
    }

    abre.addEventListener("click", function () {
      alternar(!painel.classList.contains("aberto"));
    });
    if (fecha) fecha.addEventListener("click", function () { alternar(false); });
    painel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { alternar(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") alternar(false);
    });
  })();

  /* ---------- Revelações no scroll ---------- */
  (function revela() {
    var alvos = document.querySelectorAll("[data-entra], [data-risca]");
    if (!alvos.length) return;

    if (!("IntersectionObserver" in window) || reduzido) {
      alvos.forEach(function (el) { el.classList.add("dentro"); });
      return;
    }

    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("dentro");
          obs.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
    );

    alvos.forEach(function (el) { obs.observe(el); });
  })();

  /* ---------- Spotlight que segue o cursor ---------- */
  (function spotlight() {
    var secao = document.querySelector("[data-spotlight]");
    if (!secao || reduzido) return;

    secao.addEventListener("pointermove", function (e) {
      var r = secao.getBoundingClientRect();
      secao.style.setProperty("--spot-x", ((e.clientX - r.left) / r.width) * 100 + "%");
      secao.style.setProperty("--spot-y", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  })();

  /* ---------- Contadores ---------- */
  (function contadores() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;

    function contar(el) {
      var alvo = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduzido) {
        el.textContent = String(alvo);
        return;
      }
      var inicio = performance.now();
      var dur = 1400;
      (function passo(agora) {
        var t = Math.min(1, (agora - inicio) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(alvo * eased));
        if (t < 1) requestAnimationFrame(passo);
      })(inicio);
    }

    if (!("IntersectionObserver" in window)) {
      nums.forEach(contar);
      return;
    }

    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          contar(e.target);
          obs.unobserve(e.target);
        });
      },
      { threshold: 0.5 }
    );
    nums.forEach(function (el) { obs.observe(el); });
  })();

  /* ---------- Link ativo na navegação ---------- */
  (function navAtiva() {
    var links = document.querySelectorAll(".nav-links a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var mapa = {};
    links.forEach(function (a) {
      var alvo = document.querySelector(a.getAttribute("href"));
      if (alvo) mapa[alvo.id] = a;
    });

    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.remove("ativo"); });
          if (mapa[e.target.id]) mapa[e.target.id].classList.add("ativo");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    Object.keys(mapa).forEach(function (id) {
      obs.observe(document.getElementById(id));
    });
  })();

  /* ---------- Formulário → WhatsApp ----------
     Sem backend: valida, monta a mensagem e abre o wa.me já preenchido.
     O visitante só revisa e toca em "Enviar" dentro do WhatsApp. */
  (function formulario() {
    var form = document.getElementById("gfForm");
    if (!form) return;
    var erro = document.getElementById("gfError");
    var sucesso = document.getElementById("gfSuccess");
    var botao = document.getElementById("gfSubmit");
    var rotuloBotao = botao ? botao.innerHTML : "";
    var enviando = false;

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var TELEFONE = /^[\d\s()+.\-]+$/;

    // Campos de uma linha: espaços repetidos viram um só.
    function linha(id) {
      var el = document.getElementById(id);
      return el ? el.value.replace(/\s+/g, " ").trim() : "";
    }

    // Texto livre: mantém as quebras de linha, mas sem sobras nas pontas
    // nem blocos enormes de linhas em branco.
    function texto(id) {
      var el = document.getElementById(id);
      if (!el) return "";
      return el.value
        .split("\n")
        .map(function (l) { return l.replace(/[ \t]+/g, " ").trim(); })
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }

    function digitos(s) {
      return s.replace(/\D/g, "");
    }

    // Deixa o telefone legível: "(11) 96645-6376". Fora do padrão BR, mantém como foi digitado.
    function formataTelefone(s) {
      var d = digitos(s);
      if (d.length > 11 && d.indexOf("55") === 0) d = d.slice(2);
      if (d.length === 11) return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
      if (d.length === 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
      return s;
    }

    function getFormData() {
      var contato = linha("gfContato");
      var ehEmail = contato.indexOf("@") !== -1;
      return {
        nome: linha("gfNome"),
        contato: ehEmail ? contato.toLowerCase() : contato,
        ehEmail: ehEmail,
        tipo: linha("gfTipo"),
        prazo: linha("gfPrazo"),
        mensagem: texto("gfMensagem"),
      };
    }

    // Devolve o primeiro problema encontrado ({ campo, msg }) ou null.
    function validateForm(d) {
      if (!d.nome) return { campo: "gfNome", msg: "Por favor, preencha seu nome." };
      if (d.nome.length < 2) return { campo: "gfNome", msg: "Seu nome parece curto demais. Confira, por favor." };

      if (!d.contato) return { campo: "gfContato", msg: "Deixe um e-mail ou telefone para eu te responder." };
      if (d.ehEmail) {
        if (!EMAIL.test(d.contato)) return { campo: "gfContato", msg: "Esse e-mail parece incompleto. Confira, por favor." };
      } else {
        var n = digitos(d.contato).length;
        if (!TELEFONE.test(d.contato) || n < 10 || n > 13) {
          return { campo: "gfContato", msg: "Informe um e-mail válido ou um telefone com DDD." };
        }
      }

      if (!d.mensagem) return { campo: "gfMensagem", msg: "Conte um pouco sobre o projeto." };
      return null;
    }

    function buildWhatsAppMessage(d) {
      var blocos = [
        "🚀 *NOVO CONTATO — LANDING PAGE 6.0*",
        "👤 *Nome:*\n" + d.nome,
        d.ehEmail
          ? "📧 *E-mail:*\n" + d.contato
          : "📱 *Telefone:*\n" + formataTelefone(d.contato),
      ];
      if (d.tipo) blocos.push("💻 *Tipo de projeto:*\n" + d.tipo);
      if (d.prazo) blocos.push("⏰ *Prazo desejado:*\n" + d.prazo);
      blocos.push("📝 *Sobre o projeto:*\n" + d.mensagem);
      return blocos.join("\n\n");
    }

    function whatsAppUrl(mensagem) {
      return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(mensagem);
    }

    // Precisa rodar de forma síncrona dentro do submit: é o gesto do usuário que
    // libera a nova aba no bloqueador de pop-up (principalmente Safari/iOS).
    // Retorna false se a aba foi bloqueada.
    function openWhatsApp(url) {
      var aba = window.open(url, "_blank");
      if (!aba) return false;
      try { aba.opener = null; } catch (err) { /* aba já navegou para outra origem */ }
      return true;
    }

    function marca(id, invalido) {
      var el = document.getElementById(id);
      if (!el) return;
      if (invalido) {
        el.setAttribute("aria-invalid", "true");
        el.setAttribute("aria-describedby", "gfError");
      } else {
        el.removeAttribute("aria-invalid");
        el.removeAttribute("aria-describedby");
      }
    }

    function limpaAvisos() {
      erro.hidden = true;
      sucesso.hidden = true;
      form.querySelectorAll("[aria-invalid]").forEach(function (el) { marca(el.id, false); });
    }

    function falha(problema) {
      erro.textContent = problema.msg;
      erro.hidden = false;
      marca(problema.campo, true);
      var el = document.getElementById(problema.campo);
      if (el) el.focus();
    }

    function carregando(ligar) {
      enviando = ligar;
      form.setAttribute("aria-busy", ligar ? "true" : "false");
      if (!botao) return;
      botao.disabled = ligar;
      botao.classList.toggle("is-loading", ligar);
      botao.innerHTML = ligar
        ? 'Abrindo WhatsApp… <span class="gf-spinner" aria-hidden="true"></span>'
        : rotuloBotao;
    }

    // Sempre deixa um link de reserva: se a aba foi bloqueada ou o app não abriu,
    // o visitante continua com um toque, sem perder o que escreveu.
    function confirma(url, abriu) {
      var link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = abriu ? "Não abriu? Toque aqui." : "Abrir o WhatsApp ↗";

      sucesso.textContent = abriu
        ? "Pronto! Sua mensagem já está no WhatsApp — é só revisar e tocar em Enviar. "
        : "Seu navegador bloqueou a nova aba. ";
      sucesso.appendChild(link);
      sucesso.hidden = false;
    }

    // Ao corrigir um campo marcado, o aviso some.
    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid") !== "true") return;
      marca(e.target.id, false);
      erro.hidden = true;
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (enviando) return;
      limpaAvisos();

      var dados = getFormData();
      var problema = validateForm(dados);
      if (problema) return falha(problema);

      var url = whatsAppUrl(buildWhatsAppMessage(dados));
      carregando(true);
      var abriu = openWhatsApp(url);

      window.setTimeout(function () {
        carregando(false);
        confirma(url, abriu);
      }, 900);
    });
  })();

  /* ---------- Carrossel de projetos ----------
     Roda sozinho, mas nunca contra o usuário: pausa no hover, no foco,
     quando a aba some, quando sai da tela e quando o lightbox abre. */
  (function carrossel() {
    var raiz = document.getElementById("pfCarousel");
    var palco = document.getElementById("pfStage");
    if (!raiz || !palco) return;

    var slides = Array.prototype.slice.call(palco.querySelectorAll(".pf-slide"));
    var linhas = Array.prototype.slice.call(raiz.querySelectorAll(".pf-index-row"));
    var contador = document.getElementById("pfAtual");
    var btnPrev = document.getElementById("pfPrev");
    var btnNext = document.getElementById("pfNext");
    var btnPlay = document.getElementById("pfPlay");
    var lista = document.getElementById("pfIndex");
    if (slides.length < 2) return;

    var DURACAO = 6000;
    var atual = 0;
    var timer = null;
    var querRodar = !reduzido;
    var travas = 0; // hover, foco, aba oculta, fora da tela, lightbox

    palco.classList.add("pronto");
    raiz.style.setProperty("--pf-dur", DURACAO / 1000 + "s");
    if (reduzido) raiz.classList.add("sem-auto");

    function pinta(i) {
      atual = (i + slides.length) % slides.length;

      slides.forEach(function (s, n) {
        var on = n === atual;
        s.classList.toggle("ativo", on);
        if (on) s.removeAttribute("aria-hidden");
        else s.setAttribute("aria-hidden", "true");
      });

      linhas.forEach(function (l, n) {
        l.classList.toggle("ativo", n === atual);
        l.setAttribute("aria-current", n === atual ? "true" : "false");
      });

      if (contador) contador.textContent = String(atual + 1).padStart(2, "0");
      rolaIndice();
    }

    // Mantém a linha ativa visível na lista (vertical no desktop, horizontal no mobile).
    function rolaIndice() {
      var linha = linhas[atual];
      if (!lista || !linha) return;
      var lr = lista.getBoundingClientRect();
      var br = linha.getBoundingClientRect();
      if (br.top < lr.top || br.bottom > lr.bottom) {
        lista.scrollTop += br.top - lr.top - lr.height / 2 + br.height / 2;
      }
      if (br.left < lr.left || br.right > lr.right) {
        lista.scrollLeft += br.left - lr.left - lr.width / 2 + br.width / 2;
      }
    }

    function agenda() {
      cancela();
      if (!querRodar || travas > 0) return;
      timer = window.setTimeout(function () {
        pinta(atual + 1);
        agenda();
      }, DURACAO);
    }

    function cancela() {
      if (timer) {
        window.clearTimeout(timer);
        timer = null;
      }
    }

    // Reinicia a barra de progresso do zero forçando um reflow na animação.
    function reinicia() {
      var barra = linhas[atual] && linhas[atual].querySelector(".pf-index-bar i");
      if (!barra) return;
      barra.style.animation = "none";
      void barra.offsetWidth;
      barra.style.animation = "";
    }

    function vaiPara(i, manual) {
      pinta(i);
      reinicia();
      if (manual && querRodar) {
        // Um toque do usuário não deve ser atropelado meio segundo depois.
        cancela();
        agenda();
      } else {
        agenda();
      }
    }

    function trava(ligar) {
      travas += ligar ? 1 : -1;
      if (travas < 0) travas = 0;
      raiz.classList.toggle("pausado", travas > 0 || !querRodar);
      if (travas > 0) cancela();
      else agenda();
    }

    // Expõe a trava para o lightbox pausar o carrossel enquanto estiver aberto.
    window.GM_pausaCarrossel = trava;

    btnPrev.addEventListener("click", function () { vaiPara(atual - 1, true); });
    btnNext.addEventListener("click", function () { vaiPara(atual + 1, true); });

    linhas.forEach(function (l, n) {
      l.addEventListener("click", function () { vaiPara(n, true); });
    });

    btnPlay.addEventListener("click", function () {
      querRodar = !querRodar;
      raiz.classList.toggle("sem-auto", !querRodar);
      raiz.classList.toggle("pausado", !querRodar || travas > 0);
      btnPlay.setAttribute("aria-pressed", querRodar ? "true" : "false");
      btnPlay.setAttribute("aria-label", querRodar ? "Pausar rotação automática" : "Retomar rotação automática");
      btnPlay.innerHTML = querRodar
        ? '<span class="pf-ico-pause" aria-hidden="true"></span>'
        : '<span class="pf-ico-play" aria-hidden="true"></span>';
      if (querRodar) { reinicia(); agenda(); } else { cancela(); }
    });

    raiz.addEventListener("pointerenter", function () { trava(true); });
    raiz.addEventListener("pointerleave", function () { trava(false); });
    raiz.addEventListener("focusin", function () { trava(true); });
    raiz.addEventListener("focusout", function (e) {
      if (!raiz.contains(e.relatedTarget)) trava(false);
    });

    document.addEventListener("visibilitychange", function () {
      trava(document.hidden);
    });

    if ("IntersectionObserver" in window) {
      var visivel = true;
      new IntersectionObserver(
        function (entradas) {
          var agora = entradas[0].isIntersecting;
          if (agora === visivel) return;
          visivel = agora;
          trava(!agora);
        },
        { threshold: 0.2 }
      ).observe(raiz);
    }

    raiz.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); vaiPara(atual - 1, true); }
      if (e.key === "ArrowRight") { e.preventDefault(); vaiPara(atual + 1, true); }
    });

    // Arrastar / deslizar no palco
    var x0 = null;
    palco.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    palco.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var d = e.clientX - x0;
      x0 = null;
      if (Math.abs(d) > 45) vaiPara(atual + (d < 0 ? 1 : -1), true);
    });
    palco.addEventListener("pointercancel", function () { x0 = null; });

    pinta(0);
    agenda();
  })();

  /* ---------- Lightbox dos projetos ---------- */
  (function lightbox() {
    var caixa = document.getElementById("pfLightbox");
    if (!caixa || !window.GM_PROJETOS) return;

    var dados = window.GM_PROJETOS;
    var atual = 0;
    var ultimoFoco = null;

    var els = {
      imgs: document.getElementById("pfLbImages"),
      cat: document.getElementById("pfLbCategory"),
      titulo: document.getElementById("pfLbTitle"),
      desc: document.getElementById("pfLbDesc"),
      meta: document.getElementById("pfLbMeta"),
      tags: document.getElementById("pfLbTags"),
      acoes: document.getElementById("pfLbActions"),
    };

    function pintar(i) {
      var p = dados[i];
      if (!p) return;
      atual = i;

      els.imgs.innerHTML = (p.images || [])
        .map(function (src) {
          return '<img src="' + src + '" alt="' + p.title.replace(/"/g, "&quot;") + '" loading="lazy">';
        })
        .join("");

      els.cat.textContent = p.category || "";
      els.titulo.textContent = p.title || "";
      els.desc.textContent = p.description || "";

      var meta = "";
      if (p.ano) meta += "<dt>Ano</dt><dd>" + p.ano + "</dd>";
      if (p.cliente) meta += "<dt>Cliente</dt><dd>" + p.cliente + "</dd>";
      if (p.papel) meta += "<dt>Papel</dt><dd>" + p.papel + "</dd>";
      els.meta.innerHTML = meta;
      els.meta.hidden = !meta;

      els.tags.innerHTML = (p.tags || [])
        .map(function (t) { return "<span>" + t.trim() + "</span>"; })
        .join("");

      var acoes = "";
      if (p.url) {
        acoes +=
          '<a class="button button--acid" href="' + p.url +
          '" target="_blank" rel="noopener">Ver online <span aria-hidden="true">↗</span></a>';
      }
      if (p.repo) {
        acoes +=
          '<a class="button button--ghost" href="' + p.repo +
          '" target="_blank" rel="noopener">Ver código <span aria-hidden="true">↗</span></a>';
      }
      els.acoes.innerHTML = acoes;
    }

    var pausado = false;

    function abrir(i) {
      ultimoFoco = document.activeElement;
      pintar(i);
      caixa.classList.add("aberto");
      caixa.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      if (window.GM_pausaCarrossel && !pausado) {
        window.GM_pausaCarrossel(true);
        pausado = true;
      }
      var fechar = document.getElementById("pfLbClose");
      if (fechar) fechar.focus();
    }

    function fechar() {
      caixa.classList.remove("aberto");
      caixa.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (window.GM_pausaCarrossel && pausado) {
        window.GM_pausaCarrossel(false);
        pausado = false;
      }
      if (ultimoFoco) ultimoFoco.focus();
    }

    function mover(passo) {
      pintar((atual + passo + dados.length) % dados.length);
    }

    document.querySelectorAll("[data-projeto]").forEach(function (el) {
      el.addEventListener("click", function () {
        abrir(parseInt(el.getAttribute("data-projeto"), 10) || 0);
      });
    });

    document.getElementById("pfLbClose").addEventListener("click", fechar);
    document.getElementById("pfLbPrev").addEventListener("click", function () { mover(-1); });
    document.getElementById("pfLbNext").addEventListener("click", function () { mover(1); });

    caixa.addEventListener("click", function (e) {
      if (e.target === caixa) fechar();
    });

    document.addEventListener("keydown", function (e) {
      if (!caixa.classList.contains("aberto")) return;
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowLeft") mover(-1);
      if (e.key === "ArrowRight") mover(1);
    });
  })();

  /* ---------- Ano no rodapé ---------- */
  (function ano() {
    var el = document.getElementById("anoAtual");
    if (el) el.textContent = new Date().getFullYear();
  })();
})();
