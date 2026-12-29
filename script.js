(function () {
  var KEY = "pgh-pine-count";
  var out = document.getElementById("pineCount");
  var count = parseInt(localStorage.getItem(KEY), 10) || 0;

  function render() {
    out.textContent = count;
    try { localStorage.setItem(KEY, String(count)); } catch (e) {}
  }

  document.querySelectorAll("[data-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      count = Math.max(0, count + parseInt(btn.getAttribute("data-step"), 10));
      render();
    });
  });

  document.getElementById("pineReset").addEventListener("click", function () {
    count = 0;
    render();
  });

  render();
})();
