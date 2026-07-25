(function(){
  // pega todas as páginas do livro, na ordem em que aparecem no HTML
  var paginas = Array.prototype.slice.call(document.querySelectorAll('.pagina'));
  var total = paginas.length;
  var atual = 0; // índice da página "aberta" no momento (0 = capa)

  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var pontosContainer = document.getElementById('pontos');
  var livro = document.getElementById('livro');

  // cria um pontinho de navegação pra cada página, clicável
  paginas.forEach(function(_, i){
    var ponto = document.createElement('button');
    ponto.className = 'ponto';
    ponto.setAttribute('aria-label', 'Ir para a página ' + (i + 1));
    ponto.addEventListener('click', function(){ irPara(i); });
    pontosContainer.appendChild(ponto);
  });
  var pontos = Array.prototype.slice.call(pontosContainer.children);

  // desenha o estado atual: quais páginas estão "viradas" e a pilha (z-index)
  function render(){
    paginas.forEach(function(pagina, i){
      if (i < atual){
        pagina.classList.add('virada');
        pagina.style.zIndex = i; // páginas já viradas ficam no fundo, na ordem em que foram viradas
      } else {
        pagina.classList.remove('virada');
        pagina.style.zIndex = total - i; // páginas por vir ficam empilhadas por cima
      }
    });
    pontos.forEach(function(p, i){ p.classList.toggle('ativo', i === atual); });
    btnPrev.disabled = atual === 0;
    btnNext.disabled = atual === total - 1;
  }

  function irPara(indice){
    atual = Math.max(0, Math.min(total - 1, indice));
    render();
  }
  function proxima(){ if (atual < total - 1) irPara(atual + 1); }
  function anterior(){ if (atual > 0) irPara(atual - 1); }

  btnNext.addEventListener('click', proxima);
  btnPrev.addEventListener('click', anterior);

  document.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight') proxima();
    if (e.key === 'ArrowLeft') anterior();
  });

  // deslizar o dedo pra folhear no celular
  var toqueX = 0;
  livro.addEventListener('touchstart', function(e){ toqueX = e.changedTouches[0].clientX; }, { passive:true });
  livro.addEventListener('touchend', function(e){
    var dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 40){ dx < 0 ? proxima() : anterior(); }
  }, { passive:true });

  render();

  // aviso rápido no rodapé da tela (usado pelos vídeos)
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  window.mostrarToast = function(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('visivel');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('visivel'); }, 2200);
  };

  // sacola da loja (contador simples, some ao recarregar a página)
  var carrinho = 0;
  var carrinhoEl = document.getElementById('carrinhoCount');
  window.adicionarAoCarrinho = function(nome){
    carrinho++;
    carrinhoEl.textContent = carrinho;
    mostrarToast(nome + ' adicionado à sacola');
  };
})();