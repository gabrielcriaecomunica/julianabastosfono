/* ==========================================================================
   JULIANA CÂMARA BASTOS | INTERAÇÕES LEVES E ACESSÍVEIS
   Sem bibliotecas externas: menu mobile, acordeão, mapa sob demanda e botão fixo
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. MENU MOBILE SIMPLES
     ------------------------------------------------------------------------ */
  const botaoMenu = document.querySelector(".menu-toggle");
  const painelMenu = document.getElementById("menu-mobile");

  if (botaoMenu && painelMenu) {
    const fecharMenu = () => {
      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
      painelMenu.hidden = true;
    };

    botaoMenu.addEventListener("click", () => {
      const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
      if (aberto) {
        fecharMenu();
      } else {
        botaoMenu.setAttribute("aria-expanded", "true");
        botaoMenu.setAttribute("aria-label", "Fechar menu de navegação");
        painelMenu.hidden = false;
      }
    });

    painelMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") {
        fecharMenu();
        botaoMenu.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. ACORDEÃO DE DÚVIDAS FREQUENTES (acessível por teclado e leitor de tela)
     ------------------------------------------------------------------------ */
  const acordeao = document.querySelector("[data-acordeao]");

  if (acordeao) {
    const botoes = Array.from(acordeao.querySelectorAll(".acordeao-botao"));

    botoes.forEach((botao) => {
      botao.addEventListener("click", () => {
        const estaAberto = botao.getAttribute("aria-expanded") === "true";
        const painelId = botao.getAttribute("aria-controls");
        const painel = painelId ? document.getElementById(painelId) : null;

        if (!painel) return;

        // Fecha as outras perguntas para manter a leitura calma e focada
        botoes.forEach((outro) => {
          if (outro !== botao && outro.getAttribute("aria-expanded") === "true") {
            outro.setAttribute("aria-expanded", "false");
            const outroPainel = document.getElementById(outro.getAttribute("aria-controls"));
            if (outroPainel) outroPainel.hidden = true;
          }
        });

        botao.setAttribute("aria-expanded", String(!estaAberto));
        painel.hidden = estaAberto;
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. MAPA DO CONSULTÓRIO CARREGADO SOB DEMANDA (melhor performance inicial)
     ------------------------------------------------------------------------ */
  const mapaContainer = document.getElementById("mapa-consultorio");
  const btnCarregarMapa = document.getElementById("btn-carregar-mapa");

  const injetarMapa = () => {
    if (!mapaContainer || mapaContainer.dataset.carregado === "true") return;
    const src = mapaContainer.dataset.mapSrc;
    if (!src) return;

    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = "Mapa de localização do consultório da Juliana Câmara Bastos no Edifício Manhattan, Itajaí/SC";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";

    mapaContainer.innerHTML = "";
    mapaContainer.appendChild(iframe);
    mapaContainer.dataset.carregado = "true";
  };

  if (btnCarregarMapa) {
    btnCarregarMapa.addEventListener("click", injetarMapa);
  }

  if (mapaContainer && "IntersectionObserver" in window) {
    const observadorMapa = new IntersectionObserver(
      (entradas, observer) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            injetarMapa();
            observer.disconnect();
          }
        });
      },
      { rootMargin: "120px 0px" }
    );

    observadorMapa.observe(mapaContainer);
  }

  /* ------------------------------------------------------------------------
     4. BOTÃO FIXO DE WHATSAPP NO MOBILE (aparece somente após passar a abertura)
     ------------------------------------------------------------------------ */
  const abertura = document.getElementById("abertura");
  const whatsFlutuante = document.getElementById("whats-flutuante");

  if (abertura && whatsFlutuante && "IntersectionObserver" in window) {
    const atualizarVisibilidade = (visivel) => {
      whatsFlutuante.classList.toggle("visivel", visivel);
      whatsFlutuante.setAttribute("aria-hidden", String(!visivel));
      whatsFlutuante.tabIndex = visivel ? 0 : -1;
    };

    const observadorAbertura = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          // Mostra apenas depois que a seção de abertura saiu da viewport
          atualizarVisibilidade(!entrada.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observadorAbertura.observe(abertura);
  }
})();
