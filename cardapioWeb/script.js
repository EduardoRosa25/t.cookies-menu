/* ============================================
   T-COOKIES | SCRIPT PRINCIPAL
   ============================================ */

/**
 * Configurações de Contato
 */
const CONFIG = {
    whatsapp: {
        number: '553484129289', // +55 34 8412-9289 (sem símbolos)
        message: 'Olá! Gostaria de fazer um pedido dos cookies T.COOKIES 🍪'
    }
};

/**
 * Inicializa o script quando o DOM estiver pronto
 */
document.addEventListener('DOMContentLoaded', function() {
    initWhatsAppButton();
});

/**
 * Configuração do botão WhatsApp
 */
function initWhatsAppButton() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        // Remove href anterior se existente
        ctaButton.removeAttribute('href');
        
        // Adiciona evento de clique
        ctaButton.addEventListener('click', function(event) {
            event.preventDefault();
            openWhatsApp();
        });
        
        // Torna o botão visualmente clicável
        ctaButton.style.cursor = 'pointer';
    }
}

/**
 * Abre o WhatsApp com a mensagem pré-configurada
 */
function openWhatsApp() {
    const { number, message } = CONFIG.whatsapp;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${number}?text=${encodedMessage}`;
    
    // Abre em nova aba
    window.open(whatsappUrl, '_blank');
}

/**
 * Função auxiliar para editar o número do WhatsApp
 * Uso: updateWhatsAppNumber('553484129289')
 */
function updateWhatsAppNumber(newNumber) {
    CONFIG.whatsapp.number = newNumber;
    console.log(`Número do WhatsApp atualizado para: ${newNumber}`);
}

/**
 * Função auxiliar para editar a mensagem padrão
 * Uso: updateWhatsAppMessage('Nova mensagem')
 */
function updateWhatsAppMessage(newMessage) {
    CONFIG.whatsapp.message = newMessage;
    console.log(`Mensagem atualizada para: ${newMessage}`);
}

/* ============================================
   FUNÇÕES UTILITÁRIAS ADICIONAIS
   ============================================ */

/**
 * Log de informações para debug
 */
function logConfig() {
    console.log('Configuração de Contato:', {
        whatsapp: CONFIG.whatsapp.number,
        mensagem: CONFIG.whatsapp.message
    });
}

// Log inicial (pode ser removido em produção)
console.log('T-Cookies Script inicializado com sucesso! ✓');
