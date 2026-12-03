// Educação é Mais — VLibras Widget (Suíte VLibras / Governo Federal)
// Documentação: https://vlibras.gov.br/doc/widget/installation/webpageintegration.html
(function iniciarVLibras() {
    if (window.__horizonteVLibrasIniciado) {
        return;
    }
    window.__horizonteVLibrasIniciado = true;
 
    // Verifica se o VLibras já está inicializado
    if (window.VLibras && window.VLibras.Widget && window.VLibras.Widget._initialized) {
        return;
    }
 
    function garantirEstruturaWidget() {
        if (document.querySelector('[vw]')) {
            return;
        }
        
        const raiz = document.createElement('div');
        raiz.setAttribute('vw', '');
        raiz.classList.add('enabled');
        raiz.innerHTML = [
            '<div vw-access-button class="active"></div>',
            '<div vw-plugin-wrapper>',
            '  <div class="vw-plugin-top-wrapper"></div>',
            '</div>'
        ].join('');
        document.body.appendChild(raiz);
    }
 
    function carregarPlugin() {
        garantirEstruturaWidget();
 
        const script = document.createElement('script');
        script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
        script.async = true;
        script.onload = function () {
            // Verifica se o plugin foi carregado corretamente
            if (!window.VLibras || typeof window.VLibras.Widget !== 'function') {
                console.error('VLibras plugin failed to load');
                return;
            }
            
            // Verifica se o widget já foi inicializado
            if (window.VLibras.Widget._initialized) {
                return;
            }
            
            try {
                const widget = new window.VLibras.Widget({
                    rootPath: 'https://vlibras.gov.br/app',
                    avatar: 'icaro',
                    position: 'C'  // Centralizado para melhor compatibilidade
                });
                
                // Marca como inicializado para evitar duplicação
                window.VLibras.Widget._initialized = true;
                
                console.log('VLibras widget inicializado com sucesso');
            } catch (error) {
                console.error('Erro ao inicializar VLibras widget:', error);
            }
        };
        
        script.onerror = function () {
            console.error('Erro ao carregar o script VLibras plugin');
        };
        
        document.body.appendChild(script);
    }
 
    // Verifica estado do DOM e inicia o carregamento do plugin
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            try {
                carregarPlugin();
            } catch (error) {
                console.error('Erro na inicialização do VLibras:', error);
            }
        });
    } else {
        try {
            carregarPlugin();
        } catch (error) {
            console.error('Erro na inicialização do VLibras:', error);
        }
    }
})();