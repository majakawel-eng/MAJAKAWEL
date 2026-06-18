// Tab Switching
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab and mark button as active
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Simulator Logic
function updateSimulator() {
    const population = parseFloat(document.getElementById('population').value);
    const pollution = parseInt(document.getElementById('pollution').value);
    const technology = parseInt(document.getElementById('technology').value);
    const conservation = parseInt(document.getElementById('conservation').value);

    // Update display values
    document.getElementById('popValue').textContent = population.toFixed(1) + 'x';
    
    const pollutionLevel = pollution <= 30 ? 'Low' : pollution <= 60 ? 'Medium' : 'High';
    document.getElementById('pollValue').textContent = pollutionLevel;
    
    document.getElementById('techValue').textContent = technology + '%';
    document.getElementById('consValue').textContent = conservation + '%';

    // Calculate water availability (base 100%, affected by population and pollution)
    let availability = 100;
    availability -= (population - 1) * 15; // Each population multiplier reduces availability
    availability -= (pollution / 100) * 30; // Pollution reduces availability
    availability += (technology / 100) * 25; // Technology improves availability
    availability += (conservation / 100) * 20; // Conservation improves availability
    
    availability = Math.max(10, Math.min(100, availability));

    // Calculate population with access
    let access = 100;
    access -= (population - 1) * 20;
    access -= (pollution / 100) * 25;
    access += (technology / 100) * 30;
    access += (conservation / 100) * 15;
    
    access = Math.max(5, Math.min(100, access));

    // Calculate water quality
    let quality = 100;
    quality -= (pollution / 100) * 60;
    quality += (technology / 100) * 40;
    quality += (conservation / 100) * 10;
    
    quality = Math.max(10, Math.min(100, quality));

    // Update progress bars
    document.getElementById('availabilityBar').style.width = availability + '%';
    document.getElementById('availabilityText').textContent = Math.round(availability) + '%';

    document.getElementById('accessBar').style.width = access + '%';
    document.getElementById('accessText').textContent = Math.round(access) + '%';

    document.getElementById('qualityBar').style.width = quality + '%';
    
    let qualityLabel = quality >= 80 ? 'Excellent' : quality >= 60 ? 'Good' : quality >= 40 ? 'Fair' : 'Poor';
    document.getElementById('qualityText').textContent = qualityLabel;

    // Outlook for 2050
    const averageScore = (availability + access + quality) / 3;
    let outlook = '';
    
    if (averageScore >= 75) {
        outlook = '✅ Sustainable Future Possible - SDG 6 targets achievable!';
    } else if (averageScore >= 50) {
        outlook = '⚠️ Mixed Outlook - Increased effort needed for 2050 goals';
    } else {
        outlook = '❌ Critical Crisis - Urgent action required to prevent collapse';
    }
    
    document.getElementById('outlookText').textContent = outlook;
}

// Reset Simulator
function resetSimulator() {
    document.getElementById('population').value = 1;
    document.getElementById('pollution').value = 0;
    document.getElementById('technology').value = 0;
    document.getElementById('conservation').value = 0;
    updateSimulator();
}

// Initialize simulator on page load
window.addEventListener('DOMContentLoaded', function() {
    updateSimulator();
    
    // Add scroll animation for cards
    addScrollAnimations();
});

// Scroll Animation
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideIn 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.problem-card, .solution-card, .impact-item, .result-card');
    cards.forEach(card => observer.observe(card));
}

// Add slideIn animation to CSS dynamically if not present
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Mobile menu toggle (if needed for future expansion)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    // Number keys to switch tabs (1-4 for technology-individual)
    if (event.key >= '1' && event.key <= '4') {
        const tabs = ['technology', 'policy', 'community', 'individual'];
        const tabIndex = parseInt(event.key) - 1;
        const buttons = document.querySelectorAll('.tab-button');
        
        if (buttons[tabIndex]) {
            buttons[tabIndex].click();
        }
    }
});

// Analytics tracking (basic logging)
function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
}

// Track simulator changes
const simulatorInputs = document.querySelectorAll('.simulator-controls input[type="range"]');
simulatorInputs.forEach(input => {
    input.addEventListener('change', function() {
        trackEvent('simulator_adjustment', {
            parameter: this.id,
            value: this.value
        });
    });
});

// Track button clicks
const buttons = document.querySelectorAll('.cta-button, .btn-primary, .btn-secondary, .tab-button');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('button_click', {
            buttonText: this.textContent
        });
    });
});
