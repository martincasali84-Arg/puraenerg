// Variables Globales
const header = document.getElementById('main-header');
const backgroundMusic = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');
let isMusicPlaying = false;

// Cargar carrito desde LocalStorage
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// --- FUNCIONES DEL CARRITO ---

function addToWishlist(name, price) {
    const existingProduct = wishlist.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        wishlist.push({ name, price: parseFloat(price), quantity: 1 });
    }
    
    saveAndRefresh();
}

function removeFromWishlist(index) {
    if (wishlist[index].quantity > 1) {
        wishlist[index].quantity -= 1;
    } else {
        wishlist.splice(index, 1);
    }
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

function updateWishlistUI() {
    const count = document.getElementById('wishlist-count');
    const itemsContainer = document.getElementById('wishlist-items');
    const totalSpan = document.getElementById('wishlist-total');
    
    if(!count || !itemsContainer) return;

    const totalQty = wishlist.reduce((acc, item) => acc + item.quantity, 0);
    count.innerText = totalQty;
    
    itemsContainer.innerHTML = '';
    let totalAcumulado = 0;

    wishlist.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        totalAcumulado += subtotal;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'wishlist-item';
        itemDiv.innerHTML = `
            <div class="wishlist-item-info">
                <strong>${item.quantity}x ${item.name}</strong>
                <small>$${item.price} c/u</small>
            </div>
            <span class="wishlist-item-price">$${subtotal}</span>
            <button class="btn-remove" onclick="removeFromWishlist(${index})">&times;</button>
        `;
        itemsContainer.appendChild(itemDiv);
    });
    
    totalSpan.innerText = totalAcumulado;
}

// --- WHATSAPP ---
document.getElementById('send-whatsapp').addEventListener('click', () => {
    if (wishlist.length === 0) return alert("Tu lista está vacía");
    
    let message = "¡Hola! Quisiera realizar el siguiente pedido:\n\n";
    wishlist.forEach(item => {
        message += `• ${item.quantity}x ${item.name} ($${item.price} c/u) = $${item.price * item.quantity}\n`;
    });
    message += `\n*Total: $${document.getElementById('wishlist-total').innerText}*`;
    
    window.open(`https://wa.me/5491167342470?text=${encodeURIComponent(message)}`, '_blank');
});

// --- INICIALIZACIÓN Y EVENTOS ---
document.addEventListener('DOMContentLoaded', () => {
    updateWishlistUI();

    // Modal
    const modal = document.getElementById('wishlist-modal');
    const openBtn = document.getElementById('open-wishlist');
    const closeBtn = document.querySelector('.close-modal');

    if(openBtn) openBtn.onclick = () => modal.style.display = "block";
    if(closeBtn) closeBtn.onclick = () => modal.style.display = "none";
    window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; };

    // Scroll Header
    window.addEventListener('scroll', () => {
        const inicioSection = document.getElementById('inicio');
        if (inicioSection) {
            const rect = inicioSection.getBoundingClientRect();
            rect.bottom <= 100 ? header.classList.remove('hidden') : header.classList.add('hidden');
        }
    });
});