document.addEventListener('DOMContentLoaded', () => {

    const roleta = document.getElementById('roleta');
    const botaoGirar = document.getElementById('botao-girar');
    const resultadoOverlay = document.getElementById('resultado-overlay');
    const resultadoTexto = document.getElementById('resultado-texto');
    const fecharResultadoBotao = document.getElementById('fechar-resultado');

    // Sons
    const somGiro = document.getElementById('som-giro');
    const somVitoria = document.getElementById('som-vitoria');
    const somDerrota = document.getElementById('som-derrota');
    const somQuase = document.getElementById('som-quase');

    const premios = [
        "5% DE DESCONTO",
        "10% DE DESCONTO",
        "15% DE DESCONTO",
        "NÃO FOI DESSA VEZ",
        "ENTREGA GRÁTIS",
        "REFRI GRÁTIS",
        "GIRE DE NOVO",
        "20% DE DESCONTO"
    ];

    const numPremios = premios.length;
    const anguloSegmento = 360 / numPremios;
    let podeGirar = true;

    // Função para criar os segmentos da roleta dinamicamente
    const criarSegmentos = () => {
        roleta.innerHTML = '';
        premios.forEach((premio, i) => {
            const segmento = document.createElement('div');
            segmento.className = 'segmento';
            segmento.style.setProperty('--i', i);
            
            const spanPremio = document.createElement('span');
            spanPremio.textContent = premio;
            segmento.appendChild(spanPremio);

            roleta.appendChild(segmento);
        });
    };

    // Função para verificar se o cliente já girou hoje
    const verificarGiroDiario = () => {
        const ultimoGiro = localStorage.getItem('ultimoGiroData');
        if (ultimoGiro) {
            const hoje = new Date().toDateString();
            if (ultimoGiro === hoje) {
                botaoGirar.disabled = true;
                botaoGirar.textContent = 'JÁ GIROU HOJE!';
                podeGirar = false;
            }
        }
    };
    
    // Evento de clique no botão para girar a roleta
    botaoGirar.addEventListener('click', () => {
        if (!podeGirar) return;

        podeGirar = false;
        botaoGirar.disabled = true;
        botaoGirar.textContent = 'GIRANDO...';
        
        somGiro.currentTime = 0;
        somGiro.play();

        const indicePremio = Math.floor(Math.random() * numPremios);
        const voltasExtras = Math.floor(Math.random() * 4) + 6;
        
        const anguloDestinoBase = (indicePremio * anguloSegmento) + (anguloSegmento / 2);
        const anguloFinal = (voltasExtras * 360) + anguloDestinoBase;
        
        // Remove a transição antiga para resetar e aplicar uma nova
        roleta.style.transition = 'none';
        // A linha abaixo força o navegador a recalcular o estilo, essencial para o reset
        roleta.offsetHeight; 
        
        // Aplica a nova transição e rotação
        roleta.style.transition = 'transform 6s cubic-bezier(0.25, 0.1, 0.25, 1)';
        roleta.style.transform = `rotate(-${anguloFinal}deg)`;
        
        roleta.addEventListener('transitionend', () => {
            somGiro.pause();

            const premioGanho = premios[indicePremio];
            resultadoTexto.textContent = premioGanho;
            resultadoOverlay.classList.add('show');

            if (premioGanho.toUpperCase() === "NÃO FOI DESSA VEZ") {
                somDerrota.play();
            } else if (premioGanho.toUpperCase() === "GIRE DE NOVO") {
                 somQuase.play();
            } else {
                somVitoria.play();
            }

            if (premioGanho.toUpperCase() === "GIRE DE NOVO") {
                podeGirar = true;
                botaoGirar.disabled = false;
                botaoGirar.textContent = 'GIRE DE NOVO!';
            } else {
                localStorage.setItem('ultimoGiroData', new Date().toDateString());
                botaoGirar.textContent = 'VOLTE AMANHÃ!';
            }
            
        }, { once: true });
    });

    fecharResultadoBotao.addEventListener('click', () => {
        resultadoOverlay.classList.remove('show');
    });

    criarSegmentos();
    verificarGiroDiario();
});