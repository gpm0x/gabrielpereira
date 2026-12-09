/* ============================================================
   Gabriel Mota — comportamento
   Nada aqui é obrigatório para o conteúdo aparecer: se o JS
   falhar, a página continua legível e navegável.
   ============================================================ */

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
    var fechou = false;

    function fechar() {
      if (fechou || !el.isConnected) return;
      fechou = true;
      document.body.classList.remove("is-locked");
      var hero = document.querySelector(".hero");
      if (hero) hero.classList.add("dentro");

      // Avisa a camada de movimento que a Hero pode fazer a entrada.
      window.GM_PRONTO = true;
      document.dispatchEvent(new CustomEvent("gm:pronto"));

      if (window.gsap && !reduzido) {
        window.gsap.to(el, {
          yPercent: -100,
          duration: 1.1,
          ease: "expo.inOut",
          onComplete: function () { el.remove(); },
        });
        return;
      }

      el.classList.add("pronto");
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

    // [data-risca] começa 100% recortado (clip-path) e o Chrome mede a área
    // visível já com esse recorte: o título nunca "entraria" na tela. Por isso
    // quem é vigiado é o pai dele, e o título acende junto.
    var revelar = new Map();
    alvos.forEach(function (el) {
      var vigia = el.hasAttribute("data-risca") && el.parentElement ? el.parentElement : el;
      if (!revelar.has(vigia)) revelar.set(vigia, []);
      revelar.get(vigia).push(el);
    });

    var degraus = [];
    for (var d = 0; d <= 20; d++) degraus.push(d / 20);

    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          // Pais altos nunca chegam a 15% visíveis: 140px na tela já bastam.
          if (e.intersectionRatio < 0.15 && e.intersectionRect.height < 140) return;
          (revelar.get(e.target) || []).forEach(function (el) { el.classList.add("dentro"); });
          obs.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: degraus }
    );

    revelar.forEach(function (_, vigia) { obs.observe(vigia); });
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

  /* ---------- Processo: a cena acompanha a etapa que está na tela ---------- */
  (function processo() {
    var obra = document.querySelector(".obra");
    var etapas = Array.prototype.slice.call(document.querySelectorAll(".process-list li"));
    if (!obra || !etapas.length || !("IntersectionObserver" in window)) {
      etapas.forEach(function (li) { li.classList.add("atual"); });
      return;
    }

    function mostra(n) {
      obra.setAttribute("data-etapa", n);
      etapas.forEach(function (li, i) { li.classList.toggle("atual", i === n); });
    }
    mostra(0);

    // No celular a cena ocupa o topo: a linha de leitura fica mais embaixo.
    var linha = window.matchMedia("(max-width: 900px)").matches ? 72 : 55;
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) mostra(etapas.indexOf(e.target));
      });
    }, { rootMargin: "-" + linha + "% 0px -" + (99 - linha) + "% 0px" });
    etapas.forEach(function (li) { obs.observe(li); });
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
          // data-nav: seções sem link próprio acendem o link da seção a que pertencem.
          var link = mapa[e.target.getAttribute("data-nav") || e.target.id];
          if (link) link.classList.add("ativo");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    Object.keys(mapa).forEach(function (id) {
      obs.observe(document.getElementById(id));
    });
    document.querySelectorAll("[data-nav]").forEach(function (s) { obs.observe(s); });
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

      if (!d.mensagem) return { campo: "gfMensagem", msg: "Escreva sua mensagem." };
      return null;
    }

    function buildWhatsAppMessage(d) {
      var blocos = [
        "🚀 *NOVO CONTATO PELO SITE*",
        "👤 *Nome:*\n" + d.nome,
        d.ehEmail
          ? "📧 *E-mail:*\n" + d.contato
          : "📱 *Telefone:*\n" + formataTelefone(d.contato),
      ];
      if (d.tipo) blocos.push("💡 *Assunto:*\n" + d.tipo);
      blocos.push("📝 *Mensagem:*\n" + d.mensagem);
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

  /* ---------- Cards de serviços ----------
     O preenchimento azul nasce do ponto onde o mouse entra no card, e o
     clique já deixa o assunto escolhido no formulário de contato. */
  (function cardsServico() {
    var cards = document.querySelectorAll(".svc");
    if (!cards.length) return;
    var tipo = document.getElementById("gfTipo");

    cards.forEach(function (card) {
      card.addEventListener("pointerenter", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
      var link = card.querySelector(".svc-cta");
      if (link && tipo) {
        link.addEventListener("click", function () {
          var valor = card.getAttribute("data-tipo");
          Array.prototype.forEach.call(tipo.options, function (o) {
            if (o.text === valor) tipo.value = o.value || o.text;
          });
        });
      }
    });
  })();

  /* ---------- Demonstrações das empresas ----------
     Cada botão traz o pedido e a resposta (no HTML) e puxa para a frente a
     tela de mesmo número. Dados fictícios, nada sai da página. */
  (function demonstracoes() {
    document.querySelectorAll("[data-demo]").forEach(function (caixa) {
      var botoes = caixa.querySelectorAll("[data-pedido]");
      var telas = caixa.querySelectorAll(".demo-palco img");
      var pedido = caixa.querySelector(".demo-pedido");
      var resposta = caixa.querySelector(".demo-resposta");
      var espera = 0;
      var obs = null;

      function roda(n) {
        var texto = botoes[n].getAttribute("data-pedido");
        var letras = reduzido ? texto.length : 0;
        window.clearTimeout(espera);
        botoes.forEach(function (b, i) { b.setAttribute("aria-pressed", i === n ? "true" : "false"); });
        telas.forEach(function (t, i) { t.setAttribute("data-pos", (i - n + telas.length) % telas.length); });
        resposta.textContent = "";
        resposta.classList.remove("entra");
        pedido.classList.add("digitando");

        (function digita() {
          pedido.textContent = texto.slice(0, letras);
          if (letras < texto.length) {
            letras++;
            espera = window.setTimeout(digita, 28);
            return;
          }
          espera = window.setTimeout(function () {
            pedido.classList.remove("digitando");
            resposta.textContent = botoes[n].getAttribute("data-resposta");
            resposta.classList.add("entra");
          }, reduzido ? 0 : 450);
        })();
      }

      function escolhe(n) {
        if (obs) obs.disconnect();
        roda(n);
      }
      botoes.forEach(function (b, i) { b.addEventListener("click", function () { escolhe(i); }); });
      telas.forEach(function (t, i) { t.addEventListener("click", function () { escolhe(i); }); });

      // O primeiro pedido roda sozinho quando a demonstração aparece.
      if (reduzido || !("IntersectionObserver" in window)) return;
      obs = new IntersectionObserver(function (entradas) {
        if (entradas.some(function (e) { return e.isIntersecting; })) escolhe(0);
      }, { threshold: 0.5 });
      obs.observe(caixa);
    });
  })();

  /* ---------- Portfólio pessoal de sites (filtro + lightbox) ---------- */
  (function portfolioSites() {
    var grid = document.querySelector(".pf-grid");
    if (!grid) return;

    var botoes = document.querySelectorAll(".pf-filtros button");
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".pf-card"));
    var modal = document.getElementById("pfModal");
    var img = document.getElementById("pfModalImg");
    var cat = document.getElementById("pfModalCat");
    var titulo = document.getElementById("pfModalTitulo");
    var desc = document.getElementById("pfModalDesc");
    var linkLive = document.getElementById("pfModalLive");
    var linkWpp = document.getElementById("pfModalWpp");
    var btnClose = modal ? modal.querySelector(".pf-modal-close") : null;
    var btnPrev = modal ? modal.querySelector(".pf-modal-nav--prev") : null;
    var btnNext = modal ? modal.querySelector(".pf-modal-nav--next") : null;
    var atual = 0;

    function visiveis() {
      return cards.filter(function (c) { return !c.hidden; });
    }

    botoes.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filtro = btn.getAttribute("data-filtro");
        botoes.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        cards.forEach(function (c) {
          var match = filtro === "todos" || c.getAttribute("data-cat") === filtro;
          c.hidden = !match;
          if (match) {
            c.style.opacity = "";
            c.style.transform = "";
          }
        });
        document.dispatchEvent(new CustomEvent("gm:pf-filtro"));
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      });
    });

    if (!modal || !img) return;

    function preenche(card) {
      var foto = card.querySelector(".pf-thumb img");
      var nome = card.querySelector("h3").textContent;
      var resumo = card.querySelector("p").textContent;
      var categoria = card.querySelector(".pf-cat").textContent;
      var url = card.getAttribute("data-url");

      img.src = foto.getAttribute("src");
      img.alt = foto.getAttribute("alt") || nome;
      cat.textContent = categoria;
      titulo.textContent = nome;
      desc.textContent = resumo;

      if (url) {
        linkLive.href = url;
        linkLive.hidden = false;
      } else {
        linkLive.hidden = true;
      }
      linkWpp.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" +
        encodeURIComponent("Olá, Gabriel. Vi o site \"" + nome + "\" no seu portfólio e quero fazer um parecido.");
    }

    function abre(card) {
      var lista = visiveis();
      atual = Math.max(0, lista.indexOf(card));
      preenche(lista[atual]);
      modal.hidden = false;
      document.body.classList.add("is-locked");
      if (btnClose) btnClose.focus();
    }

    function fecha() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove("is-locked");
    }

    function navega(delta) {
      var lista = visiveis();
      if (!lista.length) return;
      atual = (atual + delta + lista.length) % lista.length;
      preenche(lista[atual]);
    }

    cards.forEach(function (card) {
      card.querySelectorAll(".pf-thumb, .pf-zoom").forEach(function (gatilho) {
        gatilho.addEventListener("click", function () { abre(card); });
      });
    });

    if (btnClose) btnClose.addEventListener("click", fecha);
    if (btnPrev) btnPrev.addEventListener("click", function () { navega(-1); });
    if (btnNext) btnNext.addEventListener("click", function () { navega(1); });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) fecha();
    });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") fecha();
      else if (e.key === "ArrowLeft") navega(-1);
      else if (e.key === "ArrowRight") navega(1);
    });
  })();

  /* ---------- Movimento: GSAP + ScrollTrigger + Lenis ----------
     Só liga com as bibliotecas carregadas e sem "reduzir movimento".
     É uma camada por cima: sem ela, o site continua completo. */
  (function movimento() {
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;
    if (!gsap || !ST || reduzido) return;

    gsap.registerPlugin(ST);
    document.documentElement.classList.add("gsap");

    var ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Quebra o texto em palavras (.w) e, se pedido, em letras (.c),
    // preservando as tags internas (<em>, <i>, <br>…).
    function quebra(el, letras) {
      Array.prototype.slice.call(el.childNodes).forEach(function (no) {
        if (no.nodeType === 1) {
          quebra(no, letras);
          return;
        }
        if (no.nodeType !== 3 || !no.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        no.textContent.split(/(\s+)/).forEach(function (pedaco) {
          if (!pedaco) return;
          if (/^\s+$/.test(pedaco)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          var w = document.createElement("span");
          w.className = "w";
          if (letras) {
            Array.from(pedaco).forEach(function (ch) {
              var c = document.createElement("span");
              c.className = "c";
              c.textContent = ch;
              w.appendChild(c);
            });
          } else {
            w.textContent = pedaco;
          }
          frag.appendChild(w);
        });
        el.replaceChild(frag, no);
      });
      return Array.prototype.slice.call(el.querySelectorAll(letras ? ".c" : ".w"));
    }

    /* --- Scroll suave (Lenis) sincronizado com o ScrollTrigger --- */
    if (window.Lenis) {
      var lenis = new window.Lenis({
        duration: 1.15,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);

      // Menu e loader travam o body com .is-locked: o Lenis acompanha.
      var sincroniza = function () {
        if (document.body.classList.contains("is-locked")) lenis.stop();
        else lenis.start();
      };
      sincroniza();
      new MutationObserver(sincroniza).observe(document.body, { attributes: true, attributeFilter: ["class"] });

      // Âncoras internas rolam pelo Lenis (o "pular para o conteúdo" fica nativo, por causa do foco).
      document.addEventListener("click", function (e) {
        var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!a || e.defaultPrevented || a.classList.contains("skip-link")) return;
        var id = a.getAttribute("href");
        if (id.length < 2) return;
        var alvo = document.querySelector(id);
        if (!alvo) return;
        e.preventDefault();
        lenis.scrollTo(alvo, { offset: id === "#inicio" ? 0 : -90, duration: 1.4, force: true });
        if (window.history && history.pushState) history.pushState(null, "", id);
      });
    }

    /* --- Barra de progresso de leitura --- */
    var barra = document.querySelector(".scroll-progress i");
    if (barra) {
      gsap.to(barra, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.4 } });
    }

    /* --- Hero ---
       Só a entrada (quando o loader sai) e a profundidade com o mouse.
       Nada preso ao scroll: a passagem para a próxima seção é seca. */
    (function hero() {
      var secao = document.querySelector(".hero");
      if (!secao) return;
      var pin = secao.querySelector(".hero-pin");
      var foto = secao.querySelector(".hero-pessoa img");
      if (!pin || !foto) return;

      var gigante = secao.querySelector(".hero-giant");
      var selosIn = gsap.utils.toArray(".hero-badge-in", secao);

      var letras = [];
      gsap.utils.toArray(".hero-line", secao).forEach(function (l) {
        letras = letras.concat(quebra(l.firstElementChild, true));
        l.setAttribute("aria-hidden", "true"); // o <h1> já tem aria-label
      });
      var letrasGigantes = [];
      gsap.utils.toArray(".hero-giant-line", secao).forEach(function (l) {
        letrasGigantes = letrasGigantes.concat(quebra(l.firstElementChild, true));
      });

      // Entrada. Os .from() já deixam tudo no estado inicial enquanto o loader cobre a tela.
      var intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      intro.from(foto, { yPercent: 22, opacity: 0, duration: 1.6 }, 0)
        .from(letrasGigantes, { yPercent: 105, duration: 1.3, stagger: 0.035 }, 0.05)
        .from(letras, { yPercent: 118, rotate: 7, duration: 1.2, stagger: 0.016 }, 0.35)
        .from(".hero-kicker span", { yPercent: 110, duration: 1 }, 0.35)
        .from(".hero-topline > span", { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.3)
        .from(".hero-intro, .hero-actions > *", { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, 0.6)
        .from(selosIn, { scale: 0, rotation: -30, opacity: 0, duration: 1.1, stagger: 0.12, ease: "back.out(1.8)" }, 0.8);

      function toca() {
        if (intro.progress() === 0 && !intro.isActive()) intro.play();
      }
      if (window.GM_PRONTO) gsap.delayedCall(0.1, toca);
      else document.addEventListener("gm:pronto", function () { gsap.delayedCall(0.35, toca); }, { once: true });
      gsap.delayedCall(5, toca); // trava de segurança

      // Profundidade com o mouse: nome vai para um lado, foto e selos para o outro.
      if (ponteiroFino) {
        var camadas = [
          { el: gigante, f: -26 },
          { el: foto, f: 14 },
        ].concat(selosIn.map(function (el, i) { return { el: el, f: [30, -24, 18][i] || 14 }; }));
        var movers = camadas.filter(function (c) { return c.el; }).map(function (c) {
          return {
            x: gsap.quickTo(c.el, "x", { duration: 0.9, ease: "power3" }),
            y: gsap.quickTo(c.el, "y", { duration: 0.9, ease: "power3" }),
            f: c.f,
          };
        });
        pin.addEventListener("pointermove", function (e) {
          var nx = e.clientX / window.innerWidth - 0.5;
          var ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach(function (m) {
            m.x(nx * m.f);
            m.y(ny * m.f * 0.5);
          });
        });
      }
    })();

    /* --- Empresas: o primeiro card trava na tela e o segundo sobe por cima ---
       Vem antes dos outros gatilhos porque aumenta a altura da página. */
    (function pilha() {
      var caixa = document.querySelector(".emp-pilha");
      var cards = gsap.utils.toArray(".emp");
      if (!caixa || cards.length !== 2) return;

      var FOLGA = 0.35; // pausa antes e depois da troca, em alturas de tela
      function topo() { return Math.max(88, (window.innerHeight - caixa.offsetHeight) / 2); }
      function cabe() { return caixa.offsetHeight + 104 <= window.innerHeight; }
      // Distância para o segundo card começar logo abaixo da tela.
      function sobe() {
        return 24 + (cabe() ? window.innerHeight - topo() : caixa.offsetHeight);
      }
      function pausa() { return window.innerHeight * FOLGA; }

      var tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: caixa,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          // Card maior que a tela: só trava depois que ele foi lido até o fim.
          start: function () { return cabe() ? "top " + topo() : "bottom bottom-=12"; },
          end: function () { return "+=" + (sobe() + pausa() * 2); },
        },
      });
      tl.fromTo(cards[1], { y: sobe }, { y: 0, duration: sobe(), immediateRender: true }, pausa())
        .to(cards[0], { scale: 0.94, y: -26, transformOrigin: "50% 0%", duration: sobe() }, pausa())
        .to({}, { duration: pausa() });

      gsap.fromTo(cards[0], { rotationX: -16, opacity: 0.3, transformPerspective: 1400 }, {
        rotationX: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: caixa, start: "top 95%", end: "top 35%", scrub: true },
      });

      // Teclado: se o foco cair no card escondido, a página vai até ele.
      caixa.addEventListener("focusin", function (e) {
        if (!e.target.matches(":focus-visible")) return;
        var st = tl.scrollTrigger;
        var segundo = cards[1].contains(e.target);
        if (segundo && st.progress < 0.8) window.scrollTo({ top: st.end - 4, behavior: "instant" });
        if (!segundo && st.progress > 0.25) window.scrollTo({ top: st.start, behavior: "instant" });
      });
    })();

    /* --- Portfólio: galeria horizontal presa ao scroll do mouse (desktop) e parallax no mobile --- */
    (function portfolioScroll() {
      var palco = document.querySelector(".pf-palco");
      var viewport = document.querySelector(".pf-viewport");
      var grid = document.querySelector(".pf-grid");
      if (!palco || !viewport || !grid) return;

      var cards = Array.prototype.slice.call(grid.querySelectorAll(".pf-card"));
      var barra = palco.querySelector(".pf-barra");
      var prog = palco.querySelector(".pf-progress i");
      var counter = palco.querySelector(".pf-counter");

      function pad2(n) { return (n < 10 ? "0" : "") + n; }

      var mm = gsap.matchMedia();

      mm.add("(min-width: 901px)", function () {
        var ctx = null;

        function monta() {
          if (ctx) ctx.revert();
          ctx = gsap.context(function () {
            var visiveis = cards.filter(function (c) { return !c.hidden; });
            var dist = function () { return Math.max(0, grid.scrollWidth - viewport.clientWidth); };
            if (counter) counter.textContent = pad2(visiveis.length ? 1 : 0) + " / " + pad2(visiveis.length);
            if (prog) gsap.set(prog, { scaleX: 0 });

            gsap.fromTo(palco, { rotationX: -8, opacity: 0.35, transformPerspective: 1400 }, {
              rotationX: 0, opacity: 1, ease: "none",
              scrollTrigger: { trigger: palco, start: "top 95%", end: "top 40%", scrub: true },
            });

            if (dist() <= 8) {
              if (barra) barra.style.display = "none";
              return;
            }
            if (barra) barra.style.display = "";

            function topo() { return Math.max(84, (window.innerHeight - palco.offsetHeight) / 2); }

            var hTween = gsap.to(grid, {
              x: function () { return -dist(); },
              ease: "none",
              scrollTrigger: {
                trigger: palco,
                pin: true,
                scrub: 0.8,
                invalidateOnRefresh: true,
                anticipatePin: 1,
                start: function () { return "top " + topo(); },
                end: function () { return "+=" + Math.max(300, dist()); },
                onUpdate: function (self) {
                  if (prog) gsap.set(prog, { scaleX: self.progress });
                  if (counter && visiveis.length) {
                    var idx = Math.min(visiveis.length, Math.max(1, Math.round(self.progress * (visiveis.length - 1)) + 1));
                    counter.textContent = pad2(idx) + " / " + pad2(visiveis.length);
                  }
                },
              },
            });

            visiveis.forEach(function (card) {
              var foto = card.querySelector(".pf-thumb img");
              if (!foto) return;
              gsap.fromTo(foto, { scale: 1.08, xPercent: -3.5 }, {
                scale: 1.08, xPercent: 3.5, ease: "none",
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: hTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              });
            });
          }, palco);
        }

        monta();
        var aoFiltrar = function () {
          monta();
          ST.refresh();
        };
        document.addEventListener("gm:pf-filtro", aoFiltrar);

        return function () {
          document.removeEventListener("gm:pf-filtro", aoFiltrar);
          if (ctx) ctx.revert();
        };
      });

      mm.add("(max-width: 900px)", function () {
        var ctx = null;

        function montaMobile() {
          if (ctx) ctx.revert();
          ctx = gsap.context(function () {
            cards.forEach(function (card) {
              if (card.hidden) return;
              gsap.from(card, {
                y: 48, opacity: 0.2, ease: "none",
                scrollTrigger: { trigger: card, start: "top 95%", end: "top 68%", scrub: true },
              });
            });
          }, palco);
        }

        montaMobile();
        var aoFiltrar = function () {
          montaMobile();
          ST.refresh();
        };
        document.addEventListener("gm:pf-filtro", aoFiltrar);

        return function () {
          document.removeEventListener("gm:pf-filtro", aoFiltrar);
          if (ctx) ctx.revert();
        };
      });
    })();

    /* --- Palavras em itálico dos títulos deslizam com o scroll --- */
    gsap.utils.toArray(".section-em").forEach(function (em) {
      gsap.fromTo(em,
        { xPercent: 14 },
        { xPercent: 0, ease: "none", scrollTrigger: { trigger: em, start: "top bottom", end: "top 40%", scrub: 1 } });
    });

    /* --- Sobre: os selos do fundador chegam e ficam flutuando --- */
    var chipsSobre = gsap.utils.toArray(".about-chip");
    if (chipsSobre.length) {
      gsap.from(chipsSobre, {
        scale: 0.6, opacity: 0, y: 30, duration: 1, stagger: 0.18, ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".about-visual", start: "top 70%" },
      });
      chipsSobre.forEach(function (c, i) {
        gsap.to(c, { yPercent: i % 2 ? 18 : -18, duration: 2.4 + i * 0.4, ease: "sine.inOut", repeat: -1, yoyo: true });
      });
    }

    /* --- Como eu construo: mensagens soltas viram uma lista resolvida --- */
    (function notas() {
      var itens = gsap.utils.toArray(".notas li");
      if (!itens.length) return;
      var solto = [[-7, 30, -8], [5, -10, 6], [-9, 40, 9], [4, -20, -7], [-5, 10, 5]];
      var tl = gsap.timeline({
        scrollTrigger: { trigger: ".notas", start: "top 75%", end: "center 48%", scrub: 0.8 },
      });
      itens.forEach(function (li, i) {
        var s = solto[i % solto.length];
        tl.from(li, { xPercent: s[0], y: s[1], rotation: s[2], duration: 1, ease: "power2.inOut" }, i * 0.12);
        tl.from(li.querySelector("span"), { scale: 0, opacity: 0, duration: 0.4, ease: "back.out(2)" }, 0.9 + i * 0.12);
      });
    })();

    /* --- Serviços: os cards sobem em lote, inclinados, conforme entram --- */
    var servicos = gsap.utils.toArray(".svc");
    if (servicos.length) {
      gsap.set(servicos, { opacity: 0, y: 80, rotateX: -14, transformPerspective: 900, transformOrigin: "50% 100%" });
      ST.batch(servicos, {
        start: "top 90%",
        once: true,
        onEnter: function (lote) {
          gsap.to(lote, { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.1, ease: "expo.out" });
        },
      });
    }

    /* --- Sobre: o texto de abertura se "acende" palavra por palavra --- */
    var lead = document.querySelector(".about-lead");
    if (lead) {
      gsap.fromTo(quebra(lead, false), { opacity: 0.14 }, {
        opacity: 1, stagger: 0.08, ease: "none",
        scrollTrigger: { trigger: lead, start: "top 85%", end: "bottom 45%", scrub: true },
      });
    }
    var retrato = document.querySelector(".profile-card img");
    if (retrato) {
      gsap.fromTo(retrato, { yPercent: -7, scale: 1.16 }, {
        yPercent: 7, scale: 1.16, ease: "none",
        scrollTrigger: { trigger: ".profile-card", start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    /* --- Contato: o formulário sobe ao entrar --- */
    var form = document.querySelector(".gf-form");
    if (form) {
      gsap.from(form, {
        y: 90, rotation: -1.5, opacity: 0, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".contact-section", start: "top 70%", toggleActions: "play none none reverse" },
      });
    }

    /* --- Rodapé: assinatura gigante nasce letra a letra --- */
    var assinatura = document.querySelector(".footer-word");
    if (assinatura) {
      gsap.from(quebra(assinatura, true), {
        yPercent: 110, opacity: 0, stagger: 0.03, ease: "none",
        scrollTrigger: { trigger: ".site-footer", start: "top 95%", end: "top 35%", scrub: 1 },
      });
    }

    /* --- Botões magnéticos + cursor (só com mouse) --- */
    if (ponteiroFino) {
      document.querySelectorAll(".button, .nav-cta").forEach(function (b) {
        var xTo = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3" });
        var yTo = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3" });
        b.addEventListener("pointermove", function (e) {
          var r = b.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.28);
          yTo((e.clientY - r.top - r.height / 2) * 0.4);
        });
        b.addEventListener("pointerleave", function () {
          xTo(0);
          yTo(0);
        });
      });

      var anel = document.createElement("div");
      var ponto = document.createElement("div");
      anel.className = "cursor-ring";
      ponto.className = "cursor-dot";
      anel.setAttribute("aria-hidden", "true");
      ponto.setAttribute("aria-hidden", "true");
      document.body.appendChild(anel);
      document.body.appendChild(ponto);

      var anelX = gsap.quickTo(anel, "x", { duration: 0.45, ease: "power3" });
      var anelY = gsap.quickTo(anel, "y", { duration: 0.45, ease: "power3" });
      var pontoX = gsap.quickTo(ponto, "x", { duration: 0.08 });
      var pontoY = gsap.quickTo(ponto, "y", { duration: 0.08 });
      var CLICAVEL = "a, button, select, input, textarea, label, [role='button']";

      window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        document.documentElement.classList.add("cursor-on");
        anelX(e.clientX);
        anelY(e.clientY);
        pontoX(e.clientX);
        pontoY(e.clientY);
      }, { passive: true });
      document.addEventListener("pointerover", function (e) {
        anel.classList.toggle("grande", !!(e.target.closest && e.target.closest(CLICAVEL)));
      });
      document.documentElement.addEventListener("pointerleave", function () {
        document.documentElement.classList.remove("cursor-on");
      });
    }

    // Fontes e imagens mudam alturas: recalcula os gatilhos quando tudo assentar.
    window.addEventListener("load", function () { ST.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  })();

  /* ---------- Ano no rodapé ---------- */
  (function ano() {
    var el = document.getElementById("anoAtual");
    if (el) el.textContent = new Date().getFullYear();
  })();
})();
