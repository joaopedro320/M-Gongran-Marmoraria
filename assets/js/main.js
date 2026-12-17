(function(){
  var WA = '5561996227632';
  var dl = function(ev, extra){ window.dataLayer = window.dataLayer || []; var o = {event: ev}; for (var k in extra) o[k] = extra[k]; window.dataLayer.push(o); };
  var waLink = function(txt){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(txt); };

  // Topo fica sólido ao rolar
  var topo = document.getElementById('topo');
  var onScroll = function(){ topo.classList.toggle('solido', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, {passive: true}); onScroll();

  // Revelação no scroll
  var alvos = document.querySelectorAll('.duo, .faixa, .tres > div, .abas, .painel, .card, .linhas li, .guia__grid > div, .passos li, .atende__txt, .faq__lista, .orc__txt, .form, .tit-solo');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, {threshold: .12, rootMargin: '0px 0px -40px 0px'});
    alvos.forEach(function(el, i){ el.classList.add('rv'); el.style.transitionDelay = ((i % 3) * 0.08) + 's'; io.observe(el); });
  }

  // Explorador de pedras
  var pedras = [
    {fam: 'Granitos', tit: 'Resistente para o uso de todo dia', img: 'assets/img/bancada-detalhe.webp',
     desc: 'Pedra natural dura, que aguenta bem calor e riscos. As cores mais escuras disfarçam melhor marcas de uso.',
     onde: 'Cozinha, área gourmet, churrasqueira e lavanderia', mancha: 'Absorve pouco, principalmente se for impermeabilizado', cta: 'granito'},
    {fam: 'Mármores', tit: 'Veios elegantes para ambientes de destaque', img: 'assets/img/banheiro-pedra.webp',
     desc: 'Visual clássico e sofisticado. É mais sensível a ácidos como limão e vinagre, por isso pede um pouco mais de cuidado.',
     onde: 'Lavabos, lavatórios, revestimentos e pisos internos', mancha: 'Pode marcar com ácidos. Com impermeabilização e cuidado, dura muito', cta: 'mármore'},
    {fam: 'Quartzitos', tit: 'A beleza do mármore com mais resistência', img: 'assets/img/bancada-cozinha-marmore.webp',
     desc: 'Rocha natural com desenho parecido com o do mármore e dureza mais próxima à do granito. Muito usada em projetos de alto padrão.',
     onde: 'Ilhas, bancadas de destaque e frontões', mancha: 'Resiste bem no dia a dia. Algumas chapas pedem impermeabilização', cta: 'quartzito'},
    {fam: 'Industrializados', tit: 'Cor uniforme e manutenção simples', img: 'assets/img/ilha-branca.webp',
     desc: 'Superfícies com cor homogênea e baixa absorção, para quem quer um visual limpo e sem variação entre as peças.',
     onde: 'Bancadas de cozinha e banheiro, ilhas', mancha: 'Absorve muito pouco. Alguns pedem cuidado com calor direto', cta: 'superfície industrializada'}
  ];
  var painel = document.getElementById('painel');
  var abas = document.querySelectorAll('.abas button');
  var setPedra = function(i){
    var p = pedras[i];
    abas.forEach(function(b, j){ b.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
    painel.classList.add('troca');
    setTimeout(function(){
      var img = document.getElementById('p-img');
      img.src = p.img; img.alt = p.tit;
      document.getElementById('p-fam').textContent = p.fam;
      document.getElementById('p-tit').textContent = p.tit;
      document.getElementById('p-desc').textContent = p.desc;
      document.getElementById('p-onde').textContent = p.onde;
      document.getElementById('p-mancha').textContent = p.mancha;
      var cta = document.getElementById('p-cta');
      cta.textContent = 'Conversar sobre ' + p.cta;
      cta.href = waLink('Olá! Vim pelo site da Gongran e quero saber mais sobre ' + p.cta + ' para o meu projeto.');
      cta.target = '_blank'; cta.rel = 'noopener';
      painel.classList.remove('troca');
    }, 260);
    dl('pedra_view', {pedra: p.fam});
  };
  abas.forEach(function(b, i){
    b.addEventListener('click', function(){ setPedra(i); });
    b.addEventListener('keydown', function(e){
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = (i + (e.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length;
        abas[n].focus(); setPedra(n);
      }
    });
  });
  var cta0 = document.getElementById('p-cta');
  cta0.href = waLink('Olá! Vim pelo site da Gongran e quero saber mais sobre granito para o meu projeto.');
  cta0.target = '_blank'; cta0.rel = 'noopener';

  // Guia de escolha
  var resp = [];
  var passos = document.querySelectorAll('.g-passo');
  var res = document.querySelector('.g-res');
  var prog = document.getElementById('g-prog');
  var nomes = {cozinha: 'cozinha, ilha ou gourmet', banheiro: 'banheiro ou lavabo', parede: 'parede, nicho ou revestimento', piso: 'piso ou escada',
    intenso: 'uso intenso', moderado: 'uso moderado', decorativo: 'uso mais decorativo', claro: 'tom claro', escuro: 'tom escuro', nao: 'tom ainda indefinido'};
  var sugere = function(a, u, t){
    if (u === 'decorativo' || a === 'parede') return t === 'escuro'
      ? ['Mármore ou granito escuro', 'Em parede e nicho a pedra sofre pouco contato, então dá para priorizar o visual. Um mármore ou granito escuro deixa o ambiente sóbrio e elegante.']
      : ['Mármore com veios', 'Pouco contato com o dia a dia é o cenário ideal para os veios de um mármore aparecerem sem preocupação.'];
    if (a === 'banheiro') return t === 'escuro'
      ? ['Granito escuro ou quartzito', 'No banheiro a pedra pega água e produtos de limpeza. Granito e quartzito resistem bem e o tom escuro disfarça marcas.']
      : ['Quartzito claro ou mármore', 'Para um lavatório claro e requintado, o quartzito une o visual do mármore a mais resistência. Em lavabo, o mármore também vai bem.'];
    if (u === 'intenso') return t === 'claro'
      ? ['Quartzito', 'Cozinha de uso intenso com visual claro pede uma pedra dura. O quartzito aguenta calor e riscos e mantém o desenho de veios.']
      : ['Granito', 'Para o uso pesado do dia a dia, o granito é a escolha mais segura: resiste a calor, riscos e gordura, e as cores escuras disfarçam marcas.'];
    return t === 'claro'
      ? ['Quartzito ou superfície industrializada', 'Com uso moderado e tom claro, as duas opções funcionam. O quartzito traz veios naturais, o industrializado traz cor uniforme.']
      : ['Granito ou quartzito', 'Os dois resistem bem ao uso. A escolha fica entre o visual mais uniforme do granito e o desenho natural do quartzito.'];
  };
  var mostra = function(i){
    passos.forEach(function(p, j){ p.hidden = j !== i; if (j === i) { p.classList.remove('g-anim'); void p.offsetWidth; p.classList.add('g-anim'); } });
    res.hidden = i < passos.length;
    prog.style.width = Math.min(100, (i / passos.length) * 100) + '%';
  };
  passos.forEach(function(p, i){
    p.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        resp[i] = b.getAttribute('data-v');
        if (i < passos.length - 1) { mostra(i + 1); return; }
        var s = sugere(resp[0], resp[1], resp[2]);
        document.getElementById('g-tit').textContent = s[0];
        document.getElementById('g-txt').textContent = s[1];
        document.getElementById('g-wa').href = waLink('Olá! Usei o guia do site da Gongran.\nAmbiente: ' + nomes[resp[0]] + '\nUso: ' + nomes[resp[1]] + '\nTom: ' + nomes[resp[2]] + '\nSugestão: ' + s[0] + '\nQuero um orçamento.');
        mostra(passos.length);
        res.classList.remove('g-anim'); void res.offsetWidth; res.classList.add('g-anim');
        dl('guia_concluido', {sugestao: s[0]});
      });
    });
  });
  document.getElementById('g-refaz').addEventListener('click', function(){ resp = []; mostra(0); });

  // Links "Orçar" preenchem a peça no formulário
  var sel = document.getElementById('produto');
  document.querySelectorAll('[data-produto]').forEach(function(a){
    a.addEventListener('click', function(){
      var p = a.getAttribute('data-produto');
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === p) { sel.selectedIndex = i; break; }
      sel.dispatchEvent(new Event('change', {bubbles: true}));
    });
  });

  // Máscara de telefone
  var tel = document.getElementById('tel');
  tel.addEventListener('input', function(){
    var d = tel.value.replace(/\D/g, '').slice(0, 11), v = '';
    if (d.length > 0) v = '(' + d.slice(0, 2);
    if (d.length >= 3) v += ') ' + d.slice(2, 3);
    if (d.length >= 4) v += ' ' + d.slice(3, 7);
    if (d.length >= 8) v += '-' + d.slice(7, 11);
    tel.value = v;
  });

  // Botão só libera com tudo válido
  var form = document.getElementById('form');
  var btn = document.getElementById('enviar');
  var aviso = document.getElementById('aviso');
  var checa = function(){
    var ok = form.checkValidity();
    btn.disabled = !ok;
    aviso.textContent = ok ? 'A conversa abre no WhatsApp com tudo escrito.' : 'Preencha os campos para liberar o envio.';
  };
  form.addEventListener('input', checa);
  form.addEventListener('change', checa);
  checa();

  form.addEventListener('submit', function(ev){
    ev.preventDefault();
    if (!form.checkValidity()) { checa(); return; }
    var f = form.elements;
    var linhas = [
      'Olá! Vim pelo site da Gongran Marmoraria e quero um orçamento.', '',
      '*Nome:* ' + f.nome.value.trim(),
      '*WhatsApp:* ' + f.tel.value.trim(),
      '*Cidade/bairro da obra:* ' + f.bairro.value.trim(),
      '*Peça principal:* ' + f.produto.value,
      '*Fase da obra:* ' + f.fase.value
    ];
    if (f.msg.value.trim()) linhas.push('*Detalhes:* ' + f.msg.value.trim());
    dl('form_submit_lead', {produto: f.produto.value, fase: f.fase.value});
    try { sessionStorage.setItem('gongran_wa', waLink(linhas.join('\n'))); } catch (e) {}
    window.location.href = 'obrigado.html';
  });

  document.querySelectorAll('[data-wa]').forEach(function(a){
    a.addEventListener('click', function(){ dl('whatsapp_click'); });
  });
})();
