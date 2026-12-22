const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', function () {
    let currentSection = '';

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});



const themeToggleButton = document.getElementById('theme-toggle-button');

themeToggleButton.addEventListener('click', function () {
    document.documentElement.classList.toggle('dark');

    const isDark = document.documentElement.classList.contains('dark');

    themeToggleButton.setAttribute('aria-pressed', isDark);
});




const portfolioFilters = document.querySelectorAll('.portfolio-filter');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioFilters.forEach(function (button) {
    button.addEventListener('click', function () {

        portfolioFilters.forEach(function (filter) {
            filter.classList.remove('active');
            filter.setAttribute('aria-pressed', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        const selectedCategory = button.getAttribute('data-filter');

        portfolioItems.forEach(function (item) {
            const itemCategory = item.getAttribute('data-category');

            if (
                selectedCategory === 'all' ||
                selectedCategory === itemCategory
            ) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });

    });
});




const testimonialsCarousel = document.getElementById('testimonials-carousel');
const testimonialCards = document.querySelectorAll('.testimonial-card');

const nextTestimonial = document.getElementById('next-testimonial');
const prevTestimonial = document.getElementById('prev-testimonial');

const carouselIndicators = document.querySelectorAll('.carousel-indicator');

let currentTestimonial = 0;

function getVisibleCards() {
    if (window.innerWidth >= 1024) {
        return 3;
    }

    if (window.innerWidth >= 640) {
        return 2;
    }

    return 1;
}

function updateTestimonials() {
    const visibleCards = getVisibleCards();

    const maxIndex = Math.max(
        0,
        testimonialCards.length - visibleCards
    );

    currentTestimonial = Math.min(currentTestimonial, maxIndex);

    const direction = getComputedStyle(testimonialsCarousel).direction;

    const moveValue = (currentTestimonial * 100) / testimonialCards.length;

    if (direction === 'rtl') {
        testimonialsCarousel.style.transform = `translateX(${moveValue}%)`;
    } else {
        testimonialsCarousel.style.transform = `translateX(-${moveValue}%)`;
    }

    carouselIndicators.forEach(function (indicator, index) {
        const activeIndex = Math.round(
            currentTestimonial * (carouselIndicators.length - 1) / maxIndex
        );

        indicator.classList.remove('bg-accent');
        indicator.classList.add('bg-slate-400');

        indicator.setAttribute('aria-selected', 'false');

        if (index === activeIndex) {
            indicator.classList.add('bg-accent');
            indicator.setAttribute('aria-selected', 'true');
        }
    });
}

nextTestimonial.addEventListener('click', function () {
    const maxIndex = testimonialCards.length - getVisibleCards();

    if (currentTestimonial < maxIndex) {
        currentTestimonial++;
    } else {
        currentTestimonial = 0;
    }

    updateTestimonials();
});

prevTestimonial.addEventListener('click', function () {
    const maxIndex = testimonialCards.length - getVisibleCards();

    if (currentTestimonial > 0) {
        currentTestimonial--;
    } else {
        currentTestimonial = maxIndex;
    }

    updateTestimonials();
});

carouselIndicators.forEach(function (indicator, index) {
    indicator.addEventListener('click', function () {
        const maxIndex = testimonialCards.length - getVisibleCards();

        currentTestimonial = Math.round(
            index * maxIndex / (carouselIndicators.length - 1)
        );

        updateTestimonials();
    });
});

window.addEventListener('resize', updateTestimonials);

updateTestimonials();



const settingsToggle = document.getElementById('settings-toggle');
const settingsSidebar = document.getElementById('settings-sidebar');
const closeSettings = document.getElementById('close-settings');

settingsToggle.addEventListener('click', function () {
    settingsSidebar.classList.toggle('translate-x-full');
    settingsSidebar.classList.toggle('translate-x-0');

    const isOpen = settingsSidebar.classList.contains('translate-x-0');

    settingsToggle.setAttribute('aria-expanded', isOpen);
    settingsSidebar.setAttribute('aria-hidden', !isOpen);
});

closeSettings.addEventListener('click', function () {
    settingsSidebar.classList.add('translate-x-full');
    settingsSidebar.classList.remove('translate-x-0');

    settingsToggle.setAttribute('aria-expanded', 'false');
    settingsSidebar.setAttribute('aria-hidden', 'true');
});


/* Font Customization */

const fontOptions = document.querySelectorAll('.font-option');

fontOptions.forEach(function (button) {
    button.addEventListener('click', function () {
        const selectedFont = button.getAttribute('data-font');

        document.body.classList.remove(
            'font-alexandria',
            'font-tajawal',
            'font-cairo'
        );

        document.body.classList.add('font-' + selectedFont);

        fontOptions.forEach(function (font) {
            font.classList.remove('active');
            font.setAttribute('aria-checked', 'false');
        });

        button.classList.add('active');
        button.setAttribute('aria-checked', 'true');
    });
});


/* Color Customization */

const themeColorsGrid = document.getElementById('theme-colors-grid');

const themeColors = [
    '#8b5cf6',
    '#3b82f6',
    '#10b981',
    '#f43f5e',
    '#f59e0b',
    '#06b6d4',
    '#ec4899',
    '#6366f1'
];

themeColors.forEach(function (color) {
    const colorButton = document.createElement('button');

    colorButton.type = 'button';
    colorButton.style.backgroundColor = color;
    colorButton.style.width = '40px';
    colorButton.style.height = '40px';
    colorButton.style.borderRadius = '50%';
    colorButton.style.border = '3px solid transparent';
    colorButton.style.cursor = 'pointer';
    colorButton.setAttribute('aria-label', 'اختيار اللون ' + color);

    colorButton.addEventListener('click', function () {
        document.documentElement.style.setProperty('--color-primary', color);

        document.querySelectorAll('#theme-colors-grid button').forEach(function (button) {
            button.style.borderColor = 'transparent';
        });

        colorButton.style.borderColor = '#111827';
    });

    themeColorsGrid.appendChild(colorButton);
});




const resetSettings = document.getElementById('reset-settings');

resetSettings.addEventListener('click', function () {
    document.documentElement.style.removeProperty('--color-primary');

    document.body.classList.remove(
        'font-alexandria',
        'font-cairo'
    );

    document.body.classList.add('font-tajawal');

    fontOptions.forEach(function (font) {
        font.classList.remove('active');
        font.setAttribute('aria-checked', 'false');

        if (font.getAttribute('data-font') === 'tajawal') {
            font.classList.add('active');
            font.setAttribute('aria-checked', 'true');
        }
    });

    themeColorsGrid.querySelectorAll('button').forEach(function (button) {
        button.style.borderColor = 'transparent';
    });
});




const scrollToTopButton = document.getElementById('scroll-to-top');

window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
        scrollToTopButton.classList.remove('opacity-0', 'invisible');
        scrollToTopButton.classList.add('opacity-100', 'visible');
    } else {
        scrollToTopButton.classList.remove('opacity-100', 'visible');
        scrollToTopButton.classList.add('opacity-0', 'invisible');
    }
});

scrollToTopButton.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
