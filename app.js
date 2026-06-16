document.addEventListener('DOMContentLoaded', () => {
    // --- VARIABLES DE ESTADO ---
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    let autoplayInterval = null;
    let isAutoplayActive = false;
    const autoplayDuration = 10000; // 10 segundos por diapositiva en autoplay

    // --- ELEMENTOS DEL DOM ---
    const progressBar = document.getElementById('progressBar');
    const progressTicksContainer = document.getElementById('progressTicks');
    const slideIndicator = document.getElementById('slideIndicator');
    
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const playBtn = document.getElementById('playBtn');
    
    const tocToggle = document.getElementById('tocToggle');
    const sidebarToc = document.getElementById('sidebarToc');
    const tocClose = document.getElementById('tocClose');
    const tocItems = document.querySelectorAll('.toc-nav li');
    
    const helpBtn = document.getElementById('helpBtn');
    const helpModal = document.getElementById('helpModal');
    const helpClose = document.getElementById('helpClose');

    // --- INICIALIZACIÓN ---
    function init() {
        createProgressTicks();
        updateSlides();
        setupEventListeners();
        
        // Disparar evento de inicialización para la primera simulación
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('slideChanged', { detail: { slideIndex: 0 } }));
        }, 100);
    }

    // --- NAVEGACIÓN DE DIAPOSITIVAS ---
    function updateSlides() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev-slide');
            if (index === currentSlide) {
                slide.classList.add('active');
            } else if (index < currentSlide) {
                slide.classList.add('prev-slide');
            }
        });

        // Actualizar barra de progreso
        const progressPercentage = (currentSlide / (totalSlides - 1)) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Actualizar indicador
        slideIndicator.textContent = `${currentSlide + 1} / ${totalSlides}`;

        // Actualizar TOC
        tocItems.forEach((item, index) => {
            if (index === currentSlide) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Habilitar/Deshabilitar botones
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;

        // Disparar evento para que simulations.js sepa qué simulación arrancar/detener
        window.dispatchEvent(new CustomEvent('slideChanged', { detail: { slideIndex: currentSlide } }));
    }

    function goToSlide(index) {
        if (index >= 0 && index < totalSlides) {
            currentSlide = index;
            updateSlides();
        }
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            goToSlide(currentSlide + 1);
        } else if (isAutoplayActive) {
            goToSlide(0);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }

    // --- BARRA DE PROGRESO CON TICKS ---
    function createProgressTicks() {
        progressTicksContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const tick = document.createElement('div');
            tick.classList.add('progress-tick');
            tick.style.left = `${(i / (totalSlides - 1)) * 100}%`;
            
            tick.style.pointerEvents = 'auto';
            tick.style.cursor = 'pointer';
            tick.title = `Ir a Diapositiva ${i + 1}`;
            tick.addEventListener('click', (e) => {
                e.stopPropagation();
                goToSlide(i);
            });

            progressTicksContainer.appendChild(tick);
        }
    }

    // --- AUTOPLAY ---
    function toggleAutoplay() {
        if (isAutoplayActive) {
            clearInterval(autoplayInterval);
            playBtn.textContent = '▶';
            playBtn.title = 'Autoplay (P)';
            isAutoplayActive = false;
        } else {
            playBtn.textContent = '⏸';
            playBtn.title = 'Pausar Autoplay (P)';
            isAutoplayActive = true;
            autoplayInterval = setInterval(() => {
                nextSlide();
            }, autoplayDuration);
        }
    }

    // --- MODAL DE AYUDA Y SIDEBAR ---
    function toggleToc(forceClose = false) {
        if (forceClose) {
            sidebarToc.classList.remove('open');
        } else {
            sidebarToc.classList.toggle('open');
        }
    }

    function toggleHelp(forceClose = false) {
        if (forceClose) {
            helpModal.classList.remove('open');
        } else {
            helpModal.classList.add('open');
        }
    }

    // --- LISTENERS DE EVENTOS ---
    function setupEventListeners() {
        // Botones de footer
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        playBtn.addEventListener('click', toggleAutoplay);

        // Sidebar / TOC
        tocToggle.addEventListener('click', () => toggleToc());
        tocClose.addEventListener('click', () => toggleToc(true));
        
        tocItems.forEach(item => {
            item.addEventListener('click', () => {
                const slideIdx = parseInt(item.getAttribute('data-slide'));
                goToSlide(slideIdx);
                toggleToc(true); // Cerrar sidebar al hacer clic
            });
        });

        // Ayuda / Modal
        helpBtn.addEventListener('click', () => toggleHelp());
        helpClose.addEventListener('click', () => toggleHelp(true));
        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) toggleHelp(true);
        });

        // Teclado
        document.addEventListener('keydown', (e) => {
            // Ignorar atajos si el foco está en un slider o campo
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT') {
                if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    return;
                }
            }

            switch(e.key) {
                case ' ':
                case 'ArrowRight':
                    e.preventDefault();
                    nextSlide();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    prevSlide();
                    break;
                case 'p':
                case 'P':
                    toggleAutoplay();
                    break;
                case 'i':
                case 'I':
                case 'm':
                case 'M':
                    toggleToc();
                    break;
                case 'Escape':
                    toggleToc(true);
                    toggleHelp(true);
                    break;
            }
        });
    }

    // Iniciar
    init();
});
