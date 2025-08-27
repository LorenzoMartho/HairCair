/* ===================== CARRINHO ===================== */
const cartBtn = document.getElementById('cart-btn');
const cart = document.getElementById('cart');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const cartCount = document.getElementById('cart-count');

let cartArray = [];

// Abrir e fechar carrinho
cartBtn.addEventListener('click', () => {
    cart.style.right = '0';
});

closeCart.addEventListener('click', () => {
    cart.style.right = '-100%';
});

// Adicionar produtos
const addCartButtons = document.querySelectorAll('.add-cart');
addCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productDiv = e.target.closest('.produto');
        const productName = productDiv.dataset.name;
        const productPrice = parseFloat(productDiv.dataset.price);
        
        addProductToCart(productName, productPrice);
    });
});

function addProductToCart(name, price) {
    cartArray.push({ name, price });
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;

    cartArray.forEach((item, index) => {
        total += item.price;

        const li = document.createElement('li');
        li.innerHTML = `${item.name} - R$ ${item.price.toFixed(2)} <button class="remove-item" data-index="${index}">✖</button>`;
        cartItems.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = cartArray.length;

    // Adiciona funcionalidade aos botões de remover
    const removeButtons = document.querySelectorAll('.remove-item');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            cartArray.splice(index, 1); // remove o item do array
            updateCart(); // atualiza carrinho
        });
    });
}

/* ===================== FINALIZAR COMPRA ===================== */
const successOverlay = document.getElementById('success-overlay');
const closeSuccess = document.getElementById('close-success');

checkoutBtn.addEventListener('click', () => {
    if(cartArray.length === 0){
        alert("Seu carrinho está vazio!");
        return;
    }
    successOverlay.classList.add('active');
    cart.style.right = '-100%';
    cartArray = [];
    updateCart();
});

// Fechar overlay de sucesso
closeSuccess.addEventListener('click', () => {
    successOverlay.classList.remove('active');
});

/* ===================== FORMULÁRIO DE CONTATO ===================== */
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

if(form){
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        formMsg.textContent = `Obrigado, ${document.getElementById('name').value}! Sua mensagem foi enviada.`;
        form.reset();
    });
}

window.addEventListener('load', () => {
    const splash = document.getElementById('splash-screen');
    const startBtn = document.getElementById('start-btn');

    // Verifica se o usuário já viu a splash
    if(localStorage.getItem('splashSeen') === 'true') {
        splash.style.display = 'none';
    } else {
        // Mostra splash
        splash.style.display = 'flex';

        startBtn.addEventListener('click', () => {
            splash.style.transition = 'opacity 1s';
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.style.display = 'none';
                // Marca que o usuário já viu a splash
                localStorage.setItem('splashSeen', 'true');
            }, 1000);
        });
    }
});


// Mensagem de amor ao fechar o overlay
const loveMsg = document.getElementById('love-msg');

closeSuccess.addEventListener('click', () => {
    successOverlay.classList.remove('active');

    // Mostrar mensagem animada
    loveMsg.classList.add('active');

    // Remover classe após a animação terminar (5 segundos)
    setTimeout(() => {
        loveMsg.classList.remove('active');
    }, 5000); // 5 segundos
});
