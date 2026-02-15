// Variables globales
const header = document.getElementById('main-header');
const backgroundMusic = document.getElementById('background-music');
const musicToggle = document.getElementById('music-toggle');
let isMusicPlaying = false;

// Configuración de volumen muy bajo para música suave
backgroundMusic.volume = 0.15;

// Función para controlar la visibilidad del header según la sección
function handleScroll() {
    const inicioSection = document.getElementById('inicio');
    const inicioRect = inicioSection.getBoundingClientRect();
    
    // Mostrar/ocultar header según si estamos en la sección inicio
    if (inicioRect.bottom <= 100) {
        header.classList.remove('hidden');
    } else {
        header.classList.add('hidden');
    }
}

// Función para controlar la música de fondo
function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.innerHTML = '<span>🔇</span>';
    } else {
        backgroundMusic.play();
        musicToggle.classList.add('playing');
        musicToggle.innerHTML = '<span>🎵</span>';
    }
    isMusicPlaying = !isMusicPlaying;
}

// Función para iniciar la música con la primera interacción del usuario
function initMusic() {
    document.addEventListener('click', function initOnClick() {
        if (!isMusicPlaying) {
            backgroundMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.add('playing');
                musicToggle.innerHTML = '<span>🎵</span>';
            }).catch(error => {
                console.log('La reproducción automática fue bloqueada por el navegador');
            });
        }
        document.removeEventListener('click', initOnClick);
    }, { once: true });
}

// Función para navegación suave
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offset = 80; // Altura del header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Función para destacar la sección activa en el menú
function highlightActiveSection() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Ocultar header inicialmente si estamos en inicio
    handleScroll();
    
    // Event listeners
    window.addEventListener('scroll', handleScroll);
    musicToggle.addEventListener('click', toggleMusic);
    
    // Inicializar funciones
    smoothScroll();
    highlightActiveSection();
    
    // Mostrar estado inicial del botón de música
    musicToggle.innerHTML = '<span>🔇</span>';
    
    // Intentar iniciar música con primera interacción
    initMusic();
});

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Función para agregar productos
function addToWishlist(name, price) {
    wishlist.push({ name, price });
    updateWishlistUI();
    saveWishlist();
}

function updateWishlistUI() {
    const count = document.getElementById('wishlist-count');
    const itemsContainer = document.getElementById('wishlist-items');
    const totalSpan = document.getElementById('wishlist-total');
    
    count.innerText = wishlist.length;
    itemsContainer.innerHTML = '';
    let total = 0;

    wishlist.forEach((item, index) => {
        total += item.price;
        itemsContainer.innerHTML += `
            <div class="wishlist-item">
                <span>${item.name} - $${item.price}</span>
                <button onclick="removeFromWishlist(${index})" style="color:red; border:none; background:none; cursor:pointer">Eliminar</button>
            </div>
        `;
    });
    totalSpan.innerText = total;
}

function removeFromWishlist(index) {
    wishlist.splice(index, 1);
    updateWishlistUI();
    saveWishlist();
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Enviar a WhatsApp
document.getElementById('send-whatsapp').addEventListener('click', () => {
    if (wishlist.length === 0) return alert("Tu lista está vacía");
    
    let message = "¡Hola! Quisiera realizar el siguiente pedido:\n\n";
    let total = 0;
    
    wishlist.forEach(item => {
        message += `- ${item.name}: $${item.price}\n`;
        total += item.price;
    });
    
    message += `\n*Total a abonar: $${total}*`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5491167342470?text=${encodedMessage}`, '_blank');
});

// Control del Modal
const modal = document.getElementById('wishlist-modal');
document.getElementById('open-wishlist').onclick = () => modal.style.display = "block";
document.querySelector('.close-modal').onclick = () => modal.style.display = "none";