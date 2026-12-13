(function () {
  var P = PT;
  P.$$("#fmt button").forEach(function (b) {
    b.addEventListener("click", function () {
      P.$$("#fmt button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      P.$("#m-stories").hidden = b.dataset.k !== "stories";
      P.$("#m-feed").hidden = b.dataset.k !== "feed";
    });
  });
})();
