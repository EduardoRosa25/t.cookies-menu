/* ============================================
   T.COOKIES | SISTEMA DE CARRINHO
   ============================================ */

/**
 * Classe do Carrinho de Compras
 */
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.init();
    }

    /**
     * Inicializa o carrinho
     */
    init() {
        this.setupEventListeners();
        this.updateCartBadge();
    }

    /**
     * Carrega carrinho do localStorage
     */
    loadCart() {
        const saved = localStorage.getItem('tcookies_cart');
        return saved ? JSON.parse(saved) : [];
    }

    /**
     * Salva carrinho no localStorage
     */
    saveCart() {
        localStorage.setItem('tcookies_cart', JSON.stringify(this.items));
        this.updateCartBadge();
    }

    /**
     * Adiciona item ao carrinho
     */
    addItem(id, name, price) {
        const existingItem = this.items.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: id,
                name: name,
                price: parseFloat(price),
                quantity: 1
            });
        }

        this.saveCart();
        this.showNotification(`${name} adicionado ao carrinho!`);
    }

    /**
     * Remove item do carrinho
     */
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.saveCart();
        this.renderCart(); // Atualiza view imediatamente
    }

    /**
     * Atualiza quantidade de item
     */
    updateQuantity(id, quantity) {
        const item = this.items.find(item => item.id === id);
        if (item) {
            quantity = parseInt(quantity);
            if (quantity <= 0) {
                this.removeItem(id);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.renderCart(); // Atualiza view imediatamente
            }
        }
    }

    /**
     * Calcula o total do carrinho
     */
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    /**
     * Retorna quantidade total de itens
     */
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    /**
     * Limpa o carrinho
     */
    clearCart() {
        this.items = [];
        this.saveCart();
    }

    /**
     * Atualiza badge do carrinho
     */
    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        const count = this.getTotalItems();

        if (badge) {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    }

    /**
     * Renderiza o carrinho
     */
    renderCart() {
        const cartContent = document.getElementById('cart-content');
        const cartEmpty = document.getElementById('cart-empty');
        const cartItems = document.getElementById('cart-items');

        if (this.items.length === 0) {
            cartItems.innerHTML = '';
            cartEmpty.style.display = 'block';
            cartContent.style.display = 'none';
            return;
        }

        cartEmpty.style.display = 'none';
        cartContent.style.display = 'flex';

        cartItems.innerHTML = this.items.map((item, index) => `
            <div class="cart-item" data-item-id="${item.id}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="cart-qty-btn cart-minus-btn" data-item-id="${item.id}">−</button>
                    <input type="number" class="cart-qty-input" value="${item.quantity}" 
                        data-item-id="${item.id}" min="1">
                    <button class="cart-qty-btn cart-plus-btn" data-item-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">R$ ${(item.price * item.quantity).toFixed(2)}</div>
                <button class="cart-remove-btn" data-item-id="${item.id}">✕</button>
            </div>
        `).join('');

        // Attach event listeners dinamicamente após renderizar
        this.attachCartEventListeners();
        this.updateCartTotal();
    }

    /**
     * Attach event listeners para os botões do carrinho
     */
    attachCartEventListeners() {
        // Botões de remover
        document.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const itemId = btn.dataset.itemId;
                this.removeItem(itemId);
            });
        });

        // Botões de diminuir quantidade
        document.querySelectorAll('.cart-minus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const itemId = btn.dataset.itemId;
                const item = this.items.find(i => i.id === itemId);
                if (item) {
                    this.updateQuantity(itemId, item.quantity - 1);
                }
            });
        });

        // Botões de aumentar quantidade
        document.querySelectorAll('.cart-plus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const itemId = btn.dataset.itemId;
                const item = this.items.find(i => i.id === itemId);
                if (item) {
                    this.updateQuantity(itemId, item.quantity + 1);
                }
            });
        });

        // Input de quantidade
        document.querySelectorAll('.cart-qty-input').forEach(input => {
            input.addEventListener('change', (e) => {
                e.preventDefault();
                const itemId = input.dataset.itemId;
                const value = parseInt(input.value) || 0;
                if (value > 0) {
                    this.updateQuantity(itemId, value);
                }
            });

            // Evitar comportamento padrão do input
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const itemId = input.dataset.itemId;
                    const value = parseInt(input.value) || 0;
                    if (value > 0) {
                        this.updateQuantity(itemId, value);
                    }
                }
            });
        });
    }

    /**
     * Atualiza total do carrinho
     */
    updateCartTotal() {
        const totalElement = document.getElementById('cart-total');
        const subtotalElement = document.getElementById('cart-subtotal');
        const total = this.getTotal();

        if (subtotalElement) subtotalElement.textContent = `R$ ${total.toFixed(2)}`;
        if (totalElement) totalElement.textContent = `R$ ${total.toFixed(2)}`;
    }

    /**
     * Abre modal do carrinho
     */
    openCart() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.style.display = 'flex';
            this.renderCart();
        }
    }

    /**
     * Fecha modal do carrinho
     */
    closeCart() {
        const modal = document.getElementById('cart-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    /**
     * Gera mensagem para WhatsApp
     */
    generateWhatsAppMessage() {
        if (this.items.length === 0) {
            return 'Olá! Gostaria de fazer um pedido 🍪';
        }

        let message = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
        
        this.items.forEach((item, index) => {
            const subtotal = (item.price * item.quantity).toFixed(2);
            message += `${index + 1}. ${item.name} x${item.quantity} = R$ ${subtotal}\n`;
        });

        const total = this.getTotal().toFixed(2);
        message += `\n💰 TOTAL: R$ ${total}`;

        return message;
    }

    /**
     * Envia pedido pelo WhatsApp
     */
    sendToWhatsApp() {
        if (this.items.length === 0) {
            alert('Adicione itens ao carrinho!');
            return;
        }

        const message = this.generateWhatsAppMessage();
        const number = '553484129289';
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${number}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    }

    /**
     * Mostra notificação
     */
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    /**
     * Setup dos event listeners
     */
    setupEventListeners() {
        // Botão de abrir carrinho
        const openCartBtn = document.getElementById('open-cart-btn');
        if (openCartBtn) {
            openCartBtn.addEventListener('click', () => this.openCart());
        }

        // Botão de fechar carrinho
        const closeCartBtn = document.getElementById('close-cart-btn');
        if (closeCartBtn) {
            closeCartBtn.addEventListener('click', () => this.closeCart());
        }

        // Fechar carrinho ao clicar fora
        const cartModal = document.getElementById('cart-modal');
        if (cartModal) {
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) {
                    this.closeCart();
                }
            });
        }

        // Botão de enviar para WhatsApp
        const sendBtn = document.getElementById('send-cart-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendToWhatsApp());
        }

        // Botões de adicionar ao carrinho
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = btn.dataset.id;
                const name = btn.dataset.name;
                const price = btn.dataset.price;
                this.addItem(id, name, price);
            });
        });
    }
}

/**
 * Instância global do carrinho
 */
let cart;

/**
 * Inicializa quando o DOM estiver pronto
 */
document.addEventListener('DOMContentLoaded', function() {
    cart = new ShoppingCart();
});

// Log inicial
console.log('T.COOKIES - Sistema de Carrinho inicializado! 🛒');
