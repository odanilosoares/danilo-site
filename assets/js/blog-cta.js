/* CAIXAS DE CHAMADA DO BLOG
   Este é o único lugar que define as caixas de todos os artigos.
   Para mudar o texto, o botão ou o destino, altere abaixo e publique só este arquivo.
   "link" aceita WhatsApp (https://wa.me/...) ou qualquer outra página (ex.: página de vendas).
   "mensagem" só vale para WhatsApp. {artigo} vira o título do artigo.
   Atenção: se o link deixar de ser WhatsApp, o rastreio do GTM precisa de um acionador novo. */
(function () {
  var CTA = {
    meio: {
      /* uma variação por artigo, em rodízio; para usar uma só, deixe apenas um item na lista */
      variacoes: [
        ["Quer saber por onde começar a anunciar?", "Me conte o que você vende e onde atende. Eu digo por onde começaria e o que arrumar antes."],
        ["Me conta o que você vende que eu te digo por onde começar", "Pode ser em poucas linhas: o produto, a cidade e como o cliente compra hoje."],
        ["Vamos olhar o seu caso juntos?", "Cada negócio tem um ponto de partida diferente. Me conte o seu."],
        ["Quer anunciar sem gastar no escuro?", "Antes de colocar verba, vale definir o que você quer que o anúncio traga. Me chame e a gente conversa."],
        ["Em dúvida sobre quanto colocar em anúncio?", "Me conte o que você vende e quanto pensa em investir. Eu digo o que dá para esperar."]
      ],
      botao: "Chamar no WhatsApp",
      link: "https://wa.me/5519992346860",
      mensagem: "Olá, Danilo. Estou lendo o artigo \"{artigo}\" e quero conversar sobre o meu negócio."
    },
    /* entra onde o Markdown tiver a linha [[cta:plaquinha]] */
    plaquinha: {
      selo: "\u2605\u2605\u2605\u2605\u2605",
      titulo: "Seu cliente gostou? Facilite a avaliação no Google",
      texto: "Uma plaquinha com QR Code no balcão leva o cliente direto para a tela de avaliação do seu estabelecimento.",
      botao: "Conhecer a plaquinha",
      link: "/plaquinhas",
      imagem: "/plaquinhas/assets/img/modelo-avaliacao-danilo.jpg",
      alt: "Plaquinha de avaliação do Google com QR Code e NFC sobre um balcão"
    },
    /* entra onde o Markdown tiver a linha [[cta:planilha]] */
    planilha: {
      selo: "GRATUITO",
      titulo: "Planilha de Controle de Contatos e Vendas",
      texto: "Anote quem chamou, de onde veio e quando voltar a falar. O resumo de vendas é calculado sozinho. Copie para o seu Google Drive e use.",
      botao: "Copiar a planilha",
      link: "https://docs.google.com/spreadsheets/d/131Mwh8ywi2sJlavS4gFjOle8vNovFBJ-lz-iH4SNKAk/copy"
    },
    /* entra onde o Markdown tiver a linha [[cta:guia]] */
    guia: {
      selo: "GRATUITO",
      titulo: "10 mensagens para atender no WhatsApp",
      texto: "Modelos para a primeira resposta, o preço, as objeções e o retorno, cada um com um exemplo preenchido.",
      botao: "Ver as mensagens",
      link: "/blog/mensagens-para-atender-no-whatsapp"
    },
    /* entra onde o Markdown tiver a linha [[cta:site]] */
    site: {
      selo: "CRIAÇÃO DE SITES",
      titulo: "Um site para a sua empresa receber contato",
      texto: "Landing page para divulgar uma oferta ou site institucional para apresentar a empresa inteira, feito por quem trabalha com anúncios todos os dias.",
      botao: "Ver a criação de sites",
      link: "/criacao-de-sites"
    },
    fim: {
      titulo: "Próximo passo",
      texto: "Me chame no WhatsApp e conte o momento do seu negócio. Eu começo sempre pelo alinhamento do que é resultado.",
      botao: "Falar com o Danilo no WhatsApp",
      link: "https://wa.me/5519992346860",
      mensagem: "Olá, Danilo. Li o artigo \"{artigo}\" e quero conversar sobre o meu negócio.",
      /* texto próprio de um artigo, pelo slug; sem entrada, vale o texto acima */
      porArtigo: {
        "como-atender-no-whatsapp-quem-chega-pelo-anuncio": {
          texto: "Seu atendimento no WhatsApp está pronto para receber os contatos do anúncio? Me chame e conte como é hoje: quem responde, em quanto tempo e o que a pessoa recebe primeiro."
        },
        "mensagens-para-atender-no-whatsapp": {
          texto: "Atender bem é metade do caminho. A outra metade é fazer o anúncio chegar a quem procura o que você vende. Me chame no WhatsApp e conte sobre o seu negócio."
        },
        "google-meu-negocio-perfil-da-empresa": {
          texto: "Quer que eu olhe o Perfil da Empresa do seu negócio? Me chame no WhatsApp e conte o que você vende e onde atende. Eu digo o que ajustar para os clientes encontrarem você."
        }
      }
    }
  };

  var ICONE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.44 5.13L2 22l5.13-1.53a9.87 9.87 0 0 0 4.9 1.31h.01c5.46 0 9.9-4.45 9.9-9.9C21.96 6.45 17.51 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.36-.5.06-1.02.27-3.4-.83-2.87-1.32-4.7-4.3-4.85-4.5-.14-.2-1.15-1.53-1.15-2.92 0-1.38.73-2.06.98-2.35.26-.28.57-.35.76-.35h.55c.18 0 .42-.03.64.5.24.57.8 1.98.87 2.13.07.14.12.31.02.5-.1.2-.15.31-.3.48-.14.17-.3.38-.44.5-.14.14-.29.29-.13.57.17.28.75 1.24 1.6 2.01 1.1.98 2.02 1.29 2.3 1.44.28.14.44.12.6-.07.17-.2.7-.82.9-1.1.2-.28.4-.23.65-.14.26.1 1.65.78 1.94.92.28.14.47.2.54.32.07.13.07.72-.17 1.4Z"/></svg>';

  function criar(tag, classe, texto) {
    var el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
  }

  var h1 = document.querySelector("article h1");
  var artigo = h1 ? h1.textContent : "";

  document.querySelectorAll("[data-cta]").forEach(function (caixa) {
    var c = CTA[caixa.getAttribute("data-cta")];
    if (!c) return;
    var titulo = c.titulo, texto = c.texto;
    var proprio = c.porArtigo && c.porArtigo[caixa.getAttribute("data-cta-slug")];
    if (proprio) { texto = proprio.texto || texto; titulo = proprio.titulo || titulo; }
    if (c.variacoes) {
      var v = c.variacoes[(Number(caixa.getAttribute("data-cta-n")) || 0) % c.variacoes.length];
      titulo = v[0]; texto = v[1];
    }
    var whats = c.link.indexOf("wa.me/") > -1;
    var botao = criar("a", whats ? "btn btn-wa" : "btn btn-link");
    botao.href = whats ? c.link + "?text=" + encodeURIComponent(c.mensagem.replace("{artigo}", artigo)) : c.link;
    if (whats) botao.innerHTML = ICONE;
    if (c.link.indexOf("http") === 0) { botao.target = "_blank"; botao.rel = "noopener"; }
    botao.appendChild(document.createTextNode(" " + c.botao));
    var fim = caixa.getAttribute("data-cta") === "fim";
    var alvo = caixa;
    if (!c.imagem && c.selo) {
      caixa.classList.add("sem-imagem");
      alvo = caixa.appendChild(criar("div"));
      alvo.appendChild(criar("span", "cta-selo", c.selo));
    }
    if (c.imagem) {
      var img = criar("img");
      img.src = c.imagem; img.alt = c.alt || ""; img.loading = "lazy";
      caixa.appendChild(img);
      alvo = caixa.appendChild(criar("div"));
      if (c.selo) { var selo = alvo.appendChild(criar("span", "cta-selo", c.selo)); selo.setAttribute("aria-hidden", "true"); }
    }
    alvo.appendChild(criar(fim ? "h2" : "p", fim ? "" : "cta-titulo", titulo));
    alvo.appendChild(criar("p", "", texto));
    alvo.appendChild(botao);
  });
})();
