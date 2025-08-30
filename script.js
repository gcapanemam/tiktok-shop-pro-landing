// Animações e interatividade da página
document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });

    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animação aos cards de features
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Aplicar animação aos cards de depoimentos
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });

    // Animação das estrelas nos depoimentos
    const starsContainers = document.querySelectorAll('.stars');
    starsContainers.forEach(starsContainer => {
        const stars = starsContainer.querySelectorAll('i');
        stars.forEach((star, index) => {
            star.style.animationDelay = `${index * 0.1}s`;
            star.style.animation = 'starGlow 2s ease-in-out infinite alternate';
        });
    });

    // Animação dos elementos flutuantes
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    function animateFloatingIcons() {
        floatingIcons.forEach((icon, index) => {
            const delay = index * 1000;
            setTimeout(() => {
                icon.style.animation = `float 3s ease-in-out infinite`;
            }, delay);
        });
    }

    animateFloatingIcons();

    // Efeito de hover nos botões
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Contador animado para as estatísticas
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }

    // Observar quando as estatísticas entram na tela
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target.querySelector('.stat-number');
                const text = statNumber.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                
                if (text.includes('B')) {
                    statNumber.textContent = '0+';
                    animateCounter(statNumber, number, 2000);
                    setTimeout(() => {
                        statNumber.textContent = number + 'B+';
                    }, 2000);
                } else {
                    statNumber.textContent = '0+';
                    animateCounter(statNumber, number, 1500);
                }
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => {
        statsObserver.observe(stat);
    });

    // Efeito parallax suave no hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Animação do mockup do telefone
    const phoneMockup = document.querySelector('.phone-mockup');
    const videoPlaceholder = document.querySelector('.video-placeholder');
    
    if (phoneMockup && videoPlaceholder) {
        phoneMockup.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotateY(5deg)';
            videoPlaceholder.style.transform = 'scale(1.1)';
        });
        
        phoneMockup.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
            videoPlaceholder.style.transform = 'scale(1)';
        });
    }

    // Efeito de digitação no título principal
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Aplicar efeito de digitação ao título principal após um delay
    setTimeout(() => {
        const mainTitle = document.querySelector('.hero-text h1');
        if (mainTitle) {
            const originalText = mainTitle.textContent;
            typeWriter(mainTitle, originalText, 80);
        }
    }, 500);

    // Adicionar efeito de ripple aos botões
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
    }

    // Adicionar CSS para o efeito ripple
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary, .btn-secondary, .btn-outline {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background-color: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Aplicar efeito ripple aos botões
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });

    // Lazy loading para melhor performance
    const lazyElements = document.querySelectorAll('[data-lazy]');
    
    const lazyObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                element.src = element.dataset.lazy;
                element.classList.remove('lazy');
                lazyObserver.unobserve(element);
            }
        });
    });

    lazyElements.forEach(element => {
        lazyObserver.observe(element);
    });

    // Adicionar funcionalidade aos botões de compra
    const buyButtons = document.querySelectorAll('.cta-button, .header-actions .btn-primary');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Simular processo de compra
            console.log('Redirecionando para checkout...');
            
            // Feedback visual
            this.style.transform = 'scale(0.95)';
            this.textContent = 'Processando...';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                // Simular redirecionamento para página de pagamento
                alert('Redirecionando para o checkout seguro!');
                // window.open('https://checkout.exemplo.com', '_blank');
                
                // Restaurar texto original
                if (this.classList.contains('cta-button')) {
                    this.innerHTML = '<i class="fas fa-shopping-cart"></i> Comprar Agora por R$ 147';
                } else {
                    this.textContent = 'Comprar Agora';
                }
            }, 1500);
        });
    });

    // Adicionar funcionalidade ao botão "Começar Agora"
    const startButton = document.querySelector('.hero-buttons .btn-primary');
    
    if (startButton) {
        startButton.addEventListener('click', function() {
            // Scroll suave para a seção de features
            const featuresSection = document.querySelector('#features');
            if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});