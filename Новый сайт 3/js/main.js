// ============================================
// ОСНОВНОЙ JAVASCRIPT ФАЙЛ
// Содержит весь функционал сайта
// ============================================

// ===== СЛАЙДЕР В ШАПКЕ =====
let currentSlideIndex = 1;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dots .dot');

// Функция для показа конкретного слайда
function showSlide(n) {
    // Проверка границ
    if (n > slides.length) currentSlideIndex = 1;
    if (n < 1) currentSlideIndex = slides.length;
    
    // Скрываем все слайды
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Показываем нужный слайд
    slides[currentSlideIndex - 1].classList.add('active');
    dots[currentSlideIndex - 1].classList.add('active');
}

// Следующий/предыдущий слайд
function changeSlide(n) {
    showSlide(currentSlideIndex += n);
}

// Текущий слайд по точке
function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}

// Автоматическая смена слайдов
let slideInterval = setInterval(() => changeSlide(1), 5000);

// Останавливаем автопрокрутку при наведении на слайдер
const heroSlider = document.querySelector('.hero-slider');
if (heroSlider) {
    heroSlider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    // Возобновляем автопрокрутку при уходе мыши
    heroSlider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => changeSlide(1), 5000);
    });
}

// ===== ФИКСИРОВАННОЕ МЕНЮ ПРИ СКРОЛЛЕ =====
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');

// Добавляем класс при скролле
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Подсветка активного пункта меню при скролле
    highlightNavOnScroll();
});

// Бургер-меню для мобильных
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Закрытие меню при клике на ссылку
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Подсветка активного пункта меню при скролле
function highlightNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 200; // Отступ для более ранней активации
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${sectionId}` || (sectionId === 'hero' && href === '#hero')) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== ФОРМА ОБРАТНОЙ СВЯЗИ =====
// Открытие модального окна с формой
function openModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Закрытие модального окна
function closeModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Закрытие по клику вне окна
window.onclick = function(event) {
    const contactModal = document.getElementById('contactModal');
    const policyModal = document.getElementById('policyModal');
    
    if (event.target === contactModal) {
        closeModal();
    }
    if (event.target === policyModal) {
        closePolicyModal();
    }
}

// Валидация формы
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', validateForm);
    }
    
    // Маска для телефона (простая)
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhone);
    }
});

// Форматирование телефона (простая маска)
function formatPhone(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    
    e.target.value = value;
}

// Валидация формы перед отправкой
function validateForm(e) {
    e.preventDefault();
    
    let isValid = true;
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const policyCheck = document.getElementById('policy');
    
    // Сброс ошибок
    clearErrors();
    
    // Проверка имени (только русские буквы, пробелы, дефисы)
    if (nameInput) {
        const nameRegex = /^[А-Яа-яЁё\s\-]+$/;
        if (!nameRegex.test(nameInput.value)) {
            showError('name', 'Пожалуйста, введите корректное имя (только русские буквы)');
            isValid = false;
        }
    }
    
    // Проверка телефона (11 цифр)
    if (phoneInput) {
        const phoneRegex = /^[78][0-9]{10}$/;
        if (!phoneRegex.test(phoneInput.value)) {
            showError('phone', 'Введите корректный номер телефона (11 цифр, начинается с 7 или 8)');
            isValid = false;
        }
    }
    
    // Проверка согласия с политикой
    if (policyCheck && !policyCheck.checked) {
        alert('Необходимо согласиться с Политикой конфиденциальности');
        isValid = false;
    }
    
    // Honeypot проверка (защита от спама)
    const honeypot = document.querySelector('input[name="honeypot"]');
    if (honeypot && honeypot.value !== '') {
        console.log('Спам-бот обнаружен');
        isValid = false;
    }
    
    // Если всё ок, отправляем форму
    if (isValid) {
        const successDiv = document.getElementById('formSuccess');
        if (successDiv) {
            successDiv.style.display = 'block';
        }
        if (form) {
            form.reset();
        }
        
        // Закрываем модальное окно через 3 секунды
        setTimeout(() => {
            closeModal();
            if (successDiv) {
                successDiv.style.display = 'none';
            }
        }, 3000);
    }
}

// Показать ошибку
function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorDiv = document.getElementById(`${fieldId}-error`);
    
    if (input) {
        input.classList.add('error');
    }
    if (errorDiv) {
        errorDiv.textContent = message;
    }
}

// Очистить ошибки
function clearErrors() {
    document.querySelectorAll('.form-group input').forEach(input => {
        input.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
}

// ===== ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ =====
// Открытие модального окна с политикой
function openPolicyModal() {
    const modal = document.getElementById('policyModal');
    const content = document.getElementById('policyContent');
    
    if (modal && content) {
        // Загружаем текст из файла policy.txt
        fetch('policy.txt')
            .then(response => response.text())
            .then(text => {
                content.innerHTML = text.replace(/\n/g, '<br>');
            })
            .catch(() => {
                content.innerHTML = '<p>Политика конфиденциальности. Здесь будет описание того, как собираются и обрабатываются персональные данные.</p>';
            });
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Закрытие модального окна политики
function closePolicyModal() {
    const modal = document.getElementById('policyModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ===== ЛАЙТБОКС ДЛЯ СЕРТИФИКАТОВ =====
let currentLightboxIndex = 1;
const lightboxSlides = document.querySelectorAll('.lightbox-slide');
const lightboxDots = document.querySelectorAll('.lightbox-dots .dot');

// Открыть лайтбокс
function openLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Закрыть лайтбокс
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
        closeZoom();
    }
}

// Смена слайда в лайтбоксе
function showLightboxSlide(n) {
    if (!lightboxSlides.length) return;
    
    if (n > lightboxSlides.length) currentLightboxIndex = 1;
    if (n < 1) currentLightboxIndex = lightboxSlides.length;
    
    lightboxSlides.forEach(slide => slide.classList.remove('active'));
    lightboxDots.forEach(dot => dot.classList.remove('active'));
    
    lightboxSlides[currentLightboxIndex - 1].classList.add('active');
    lightboxDots[currentLightboxIndex - 1].classList.add('active');
}

// Следующий/предыдущий слайд в лайтбоксе
function changeLightboxSlide(n) {
    showLightboxSlide(currentLightboxIndex += n);
}

// Текущий слайд по точке в лайтбоксе
function currentLightboxSlide(n) {
    showLightboxSlide(currentLightboxIndex = n);
}

// ===== ЗУМ ИЗОБРАЖЕНИЙ =====
// Открыть зум
function openZoom(img) {
    const zoomModal = document.getElementById('zoomModal');
    const zoomedImg = document.getElementById('zoomedImage');
    
    if (zoomModal && zoomedImg && img) {
        zoomedImg.src = img.src;
        zoomedImg.alt = img.alt;
        zoomModal.style.display = 'block';
    }
}

// Закрыть зум
function closeZoom() {
    const zoomModal = document.getElementById('zoomModal');
    if (zoomModal) {
        zoomModal.style.display = 'none';
    }
}

// Закрытие по Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeZoom();
        closeLightbox();
        closeModal();
        closePolicyModal();
    }
});

// ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =====
document.addEventListener('DOMContentLoaded', function() {
    // Показываем первый слайд
    showSlide(1);
    
    // Показываем первый слайд лайтбокса
    if (lightboxSlides.length > 0) {
        showLightboxSlide(1);
    }
    
    // Плавный скролл к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});