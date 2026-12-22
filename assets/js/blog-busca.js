/* Busca do blog: filtra os cartões da página pelo título, resumo, categoria e texto do artigo. */
(function () {
  var campo = document.getElementById("busca");
  if (!campo) return;
  var indice = window.BLOG_INDICE || {};
  function limpar(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function filtrar() {
    var termos = limpar(campo.value).split(/\s+/).filter(Boolean);
    var total = 0;
    document.querySelectorAll("[data-grupo]").forEach(function (grupo) {
      var n = 0;
      grupo.querySelectorAll(".post-card").forEach(function (cartao) {
        var alvo = limpar(cartao.textContent + " " + indice[cartao.getAttribute("data-slug")]);
        var ok = termos.every(function (t) { return alvo.indexOf(t) > -1; });
        cartao.hidden = !ok;
        if (ok) n++;
      });
      grupo.hidden = n === 0;
      total += n;
    });
    document.getElementById("sem-resultado").hidden = total > 0;
  }
  campo.form.addEventListener("submit", function (e) { e.preventDefault(); filtrar(); });
  campo.addEventListener("input", filtrar);
  var q = new URLSearchParams(location.search).get("q");
  if (q) { campo.value = q; filtrar(); }
})();
