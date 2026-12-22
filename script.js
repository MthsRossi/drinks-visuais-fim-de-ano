/* Interações Página Pro V2: FAQ (uma aberta por vez) + feedback de prévia nos botões de plano */
(function () {
  var faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      faqButtons.forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        var ans = document.getElementById(other.getAttribute('aria-controls'));
        if (ans) ans.hidden = true;
      });
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        var target = document.getElementById(btn.getAttribute('aria-controls'));
        if (target) target.hidden = false;
      }
    });
  });

  var planBtns = document.querySelectorAll('[data-checkout-preview]');
  var notice = document.getElementById('checkout-notice');
  planBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var plano = btn.getAttribute('data-checkout-preview');
      if (notice) {
        notice.textContent = 'Prévia local: o link de checkout do ' + plano + ' será conectado após a configuração da plataforma de pagamento.';
        notice.classList.add('show');
        notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();
