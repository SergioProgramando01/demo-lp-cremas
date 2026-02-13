// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('active');
}

// Product Filtering
function filterProducts(category) {
    const cards = document.querySelectorAll('.product-card');
    const btns = document.querySelectorAll('.filter-btn');

    // Update active button
    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Modal Logic
const modal = document.getElementById('productModal');

function openModal(title, desc, price) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDesc').innerText = desc;
    document.getElementById('modalPrice').innerText = price;

    // Configurar botón del modal para agregar este producto específico
    const btn = document.getElementById('modalAddBtn');
    btn.onclick = function () {
        addToCart(title, price);
        closeModal();
    };

    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal on outside click
window.onclick = function (event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Simple Hero Slider Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

if (slides.length > 0) {
    setInterval(nextSlide, 5000); // Change every 5 seconds
}

// --- Lógica del Carrito de Compras ---
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartBadge();

    // Efecto visual en el botón flotante
    const fab = document.querySelector('.fab');
    fab.style.transform = 'scale(1.2)';
    setTimeout(() => fab.style.transform = 'scale(1)', 200);
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    badge.innerText = cart.length;
    badge.style.display = cart.length > 0 ? 'flex' : 'none';
}

function checkout(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega productos antes de enviar el pedido.");
        return;
    }

    let message = "Hola Elisyan, me gustaría realizar el siguiente pedido:%0A%0A";
    let total = 0;

    cart.forEach((item, index) => {
        message += `*${index + 1}.* ${item.name} - ${item.price}%0A`;
        // Limpiar el precio (quitar '$') para sumar
        let priceValue = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        if (!isNaN(priceValue)) total += priceValue;
    });

    message += `%0A*Total Estimado: $${total.toFixed(2)}*`;

    // Número de WhatsApp (Código país 57 para Colombia basado en el número 305...)
    const phoneNumber = "573054786001";
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}