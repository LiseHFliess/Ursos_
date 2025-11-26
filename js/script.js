document.addEventListener('DOMContentLoaded', () => {
    const scroller = document.querySelector('.image-scroller');
    
    // Verifica se o elemento existe na página
    if (!scroller) return;

    // Duplica o conteúdo para criar o efeito infinito
    // Isso é crucial para que, ao rolar, a transição pareça contínua
    scroller.innerHTML += scroller.innerHTML;

    // Obtém todos os itens duplicados
    const items = scroller.querySelectorAll('.image-item');
    
    // Define a largura total dos itens originais (para saber até onde rolar)
    let originalWidth = 0;
    items.forEach((item, index) => {
        // Assume que os itens originais são a primeira metade
        if (index < items.length / 2) {
            originalWidth += item.offsetWidth + 25; // Adiciona largura do item + gap
        }
    });

    // Variáveis de controle
    let scrollPosition = 0;
    const speed = 0.5; // Velocidade da rolagem (ajuste conforme necessário)

    function animateScroll() {
        // Incrementa a posição de rolagem
        scrollPosition += speed;

        // Se a posição de rolagem ultrapassar a largura total do conteúdo original (primeira metade)
        if (scrollPosition >= originalWidth) {
            // Volta instantaneamente para o início (o conteúdo duplicado)
            // Isso cria a ilusão de loop infinito sem que o usuário perceba o reset
            scrollPosition = 0;
        }

        // Aplica a transformação de movimento horizontal
        scroller.style.transform = `translateX(-${scrollPosition}px)`;

        // Repete a animação
        requestAnimationFrame(animateScroll);
    }

    // Inicia a animação
    animateScroll();
});