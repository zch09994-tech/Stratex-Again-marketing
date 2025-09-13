let currentPage = 'home';

// Show specific page
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        // Update navigation active state
        updateNavigation(pageId);
        // Scroll to top
        window.scrollTo(0, 0);
        // Trigger animations for the new page
        setTimeout(() => {
            triggerAnimations(targetPage);
        }, 100);
        // Close mobile menu if open
        document.getElementById('mobile-menu').classList.add('hidden');
    }
}

// Update navigation active states
function updateNavigation(activePageId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    // Find and activate the correct nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkText = link.textContent.toLowerCase();
        if ((activePageId === 'home' && linkText === 'home') ||
            (activePageId === 'services' && linkText === 'services') ||
            (activePageId === 'portfolio' && linkText === 'portfolio') ||
            (activePageId === 'about' && linkText === 'about') ||
            (activePageId === 'testimonials' && linkText === 'testimonials')) {
            link.classList.add('active');
        }
    });
}

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

// Trigger animations for page elements
function triggerAnimations(page) {
    const elements = page.querySelectorAll('.fade-in');
    elements.forEach((el, index) => {
        el.classList.remove('visible');
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
}

// Form submission handler
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const originalHTML = form.innerHTML;
    form.innerHTML = `
        <div class="text-center py-8">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
            <p class="text-gray-600 mb-4">We've received your request and will contact you within 24 hours to schedule your free strategy session.</p>
            <button onclick="resetForm(this)" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                Send Another Message
            </button>
        </div>
    `;
    form.dataset.originalHTML = originalHTML;
}

// Reset form function
function resetForm(button) {
    const form = button.closest('form');
    form.innerHTML = form.dataset.originalHTML;
}

// Toggle FAQ
function toggleFAQ(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('svg');
    content.classList.toggle('hidden');
    icon.classList.toggle('rotate-180');
}

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Initialize page
window.addEventListener('load', () => {
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    // Trigger initial animations for home page
    setTimeout(() => {
        triggerAnimations(document.getElementById('home-page'));
    }, 500);
    // Set initial navigation state
    updateNavigation('home');
});

// Handle browser back/forward buttons
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
        showPage(event.state.page);
    }
});

// Add page to browser history when navigating
const originalShowPage = showPage;
showPage = function(pageId) {
    originalShowPage(pageId);
    history.pushState({page: pageId}, '', `#${pageId}`);
};