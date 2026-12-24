// Medição da página. Visita, clique para o pagamento e UTMs são do próprio Nexus Track.
// Nada carrega para quem pede para não ser rastreado.
(() => {
  if (location.hostname !== 'drinks-visuais-fim-de-ano.vercel.app') return;
  if (navigator.globalPrivacyControl === true) return;
  const CLARITY = 'zy515b5pmo';
  const PLANOS = { '9gnune7': 'basico', 'hwnj2vi': 'completo' };

  // A fila guarda os eventos até o script do Clarity chegar.
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  document.addEventListener('click', evento => {
    const botao = evento.target.closest('a[href*="pay.cakto.com.br/"]');
    if (!botao) return;
    const plano = PLANOS[new URL(botao.href).pathname.slice(1)];
    if (plano) window.clarity('set', 'plano', plano);
    window.clarity('event', 'clique_comprar');
  });

  // ViewContent: uma vez, quando os planos aparecem na tela.
  const observar = () => {
    const planos = document.querySelectorAll('#offer .plano');
    if (!window.NexusTrack || !planos.length || !('IntersectionObserver' in window)) return;
    const olho = new IntersectionObserver(itens => {
      if (!itens.some(i => i.isIntersecting)) return;
      olho.disconnect();
      window.NexusTrack.track('ViewContent', { content_name: '60 Mapas Visuais de Drinks' });
    });
    planos.forEach(plano => olho.observe(plano));
  };
  const carregarClarity = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/' + CLARITY;
    document.head.append(script);
  };
  // Depois do conteúdo, para não atrasar a abertura da página.
  const depois = () => {
    observar();
    window.requestIdleCallback ? requestIdleCallback(carregarClarity, { timeout: 2000 }) : setTimeout(carregarClarity, 300);
  };
  document.readyState === 'complete' ? depois() : window.addEventListener('load', depois);
})();
