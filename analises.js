// Medição da página. Visita, clique para o pagamento e UTMs são do próprio Nexus Track.
(() => {
  if (navigator.globalPrivacyControl === true) return;
  // ViewContent: uma vez, quando os planos aparecem na tela.
  const planos = document.querySelectorAll('#offer .plano');
  if (!planos.length || !('IntersectionObserver' in window)) return;
  const observar = () => {
    if (!window.NexusTrack) return;
    const olho = new IntersectionObserver(itens => {
      if (!itens.some(i => i.isIntersecting)) return;
      olho.disconnect();
      window.NexusTrack.track('ViewContent', { content_name: '60 Mapas Visuais de Drinks' });
    });
    planos.forEach(plano => olho.observe(plano));
  };
  // O script do Nexus é "defer": quando a página termina de carregar, ele já rodou.
  document.readyState === 'complete' ? observar() : window.addEventListener('load', observar);
})();
