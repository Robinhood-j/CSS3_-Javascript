/* ===== PART 2: JAVASCRIPT FUNCTIONS - SCOPE, PARAMETERS & RETURN VALUES ===== */

// Global variables (global scope)
let animationCount = 0;
let cardsVisible = true;
const statusElement = document.getElementById('status');
const spinnerElement = document.getElementById('spinner');
const modalElement = document.getElementById('modal');

// Function with parameters and return value - demonstrates local scope
function calculateAnimationDelay(index, baseDelay = 100) {
    // Local variables (local scope)
    const multiplier = 1.2;
    const randomFactor = Math.random() * 50;
    
    // Return calculated value
    return (index * baseDelay * multiplier) + randomFactor;
}

// Function that returns a formatted string
function formatStatusMessage(action, count) {
    const timestamp = new Date().toLocaleTimeString();
    return `${action} completed at ${timestamp} (Count: ${count})`;
}

// Function with default parameters
function showStatus(message, duration = 3000) {
    // Local scope - these variables only exist within this function
    const element = statusElement;
    
    element.textContent = message;
    element.classList.add('show');
    
    // Return a promise for chaining
    return new Promise(resolve => {
        setTimeout(() => {
            element.classList.remove('show');
            resolve(message);
        }, duration);
    });
}

// Function demonstrating scope - accesses global variable but uses local parameters
function updateAnimationCount(increment = 1) {
    // Accessing global variable
    animationCount += increment;
    
    // Local variable
    const statusMsg = `Animations triggered: ${animationCount}`;
    
    return statusMsg;
}

// Function that returns an object with multiple values
function getRandomAnimationConfig() {
    return {
        duration: Math.random() * 2 + 0.5, // 0.5-2.5 seconds
        delay: Math.random() * 500,        // 0-500ms
        scale: Math.random() * 0.5 + 1,    // 1-1.5x
        rotation: Math.random() * 360      // 0-360 degrees
    };
}

/* ===== PART 3: COMBINING CSS ANIMATIONS WITH JAVASCRIPT ===== */

// Function to animate all cards with staggered timing
function animateAllCards() {
    const cards = document.querySelectorAll('.card');
    
    // Remove existing animation classes
    cards.forEach(card => {
        card.classList.remove('animate-pulse', 'animate-slide-in');
    });
    
    // Add animations with calculated delays
    cards.forEach((card, index) => {
        const delay = calculateAnimationDelay(index);
        
        setTimeout(() => {
            card.classList.add('animate-pulse');
            
            // Apply random transform using returned object
            const config = getRandomAnimationConfig();
            card.style.transform = `scale(${config.scale}) rotate(${config.rotation}deg)`;
            
            // Reset transform after animation
            setTimeout(() => {
                card.style.transform = '';
                card.classList.remove('animate-pulse');
            }, config.duration * 1000);
        }, delay);
    });
    
    // Update status using function return value
    const statusMsg = updateAnimationCount();
    showStatus(statusMsg);
}

// Function to toggle card visibility with animations
function toggleCardVisibility() {
    const cards = document.querySelectorAll('.card');
    
    if (cardsVisible) {
        // Hide cards with slide-out animation
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-slide-out');
                
                setTimeout(() => {
                    card.classList.add('hidden');
                    card.classList.remove('animate-slide-out');
                }, 500);
            }, index * 100);
        });
        
        cardsVisible = false;
        showStatus('Cards hidden with slide animation');
    } else {
        // Show cards with slide-in animation
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.remove('hidden');
                card.classList.add('animate-slide-in');
                
                setTimeout(() => {
                    card.classList.remove('animate-slide-in');
                }, 500);
            }, index * 100);
        });
        
        cardsVisible = true;
        showStatus('Cards shown with slide animation');
    }
}

// Function to demonstrate loading animation
function showLoadingDemo() {
    // Start spinner animation
    spinnerElement.classList.add('active');
    showStatus('Loading demonstration started...');
    
    // Simulate loading process
    setTimeout(() => {
        spinnerElement.classList.remove('active');
        
        // Chain status messages using returned promise
        showStatus('Loading complete!', 2000).then((message) => {
            console.log('Status message completed:', message);
        });
    }, 3000);
}

// Function using multiple other functions and demonstrating scope
function calculateAndShow() {
    // Local variables
    const cardCount = document.querySelectorAll('.card:not(.hidden)').length;
    const avgDelay = calculateAnimationDelay(cardCount / 2);
    
    // Format result using function
    const resultMessage = formatStatusMessage('Calculation', cardCount);
    
    // Show modal with calculated results
    showModal(`
        <h2>Calculation Results</h2>
        <p><strong>Visible Cards:</strong> ${cardCount}</p>
        <p><strong>Average Delay:</strong> ${Math.round(avgDelay)}ms</p>
        <p><strong>Total Animations:</strong> ${animationCount}</p>
        <p><em>${resultMessage}</em></p>
    `);
}

// Modal functions - demonstrate parameter passing and DOM manipulation
function showModal(content) {
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = content;
    modalElement.classList.add('active');
}

function hideModal() {
    modalElement.classList.remove('active');
}

function showCardModal(cardElement) {
    // Extract card data using parameters
    const title = cardElement.querySelector('h3').textContent;
    const description = cardElement.querySelector('p').textContent;
    const icon = cardElement.querySelector('.card-icon').textContent;
    
    // Create modal content using template literals
    const content = `
        <div style="font-size: 48px; margin-bottom: 20px;">${icon}</div>
        <h2>${title}</h2>
        <p style="margin: 20px 0; line-height: 1.6;">${description}</p>
        <button class="btn" onclick="hideModal()">Close</button>
    `;
    
    showModal(content);
}

// Reset function - uses multiple other functions
function resetAll() {
    // Reset global variables
    animationCount = 0;
    cardsVisible = true;
    
    // Reset card styles and classes
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.transform = '';
        card.className = 'card'; // Reset to base class
    });
    
    // Hide modal and spinner
    hideModal();
    spinnerElement.classList.remove('active');
    
    // Show reset confirmation
    showStatus(formatStatusMessage('Reset', 0));
}

// Event listener for modal background click
modalElement.addEventListener('click', (event) => {
    if (event.target === modalElement) {
        hideModal();
    }
});

// Initialize page with welcome message
document.addEventListener('DOMContentLoaded', () => {
    showStatus('Interactive web experience loaded!', 2000);
});

/* 
SCOPE DEMONSTRATION SUMMARY:
- Global variables: animationCount, cardsVisible, statusElement, etc.
- Local function variables: multiplier, randomFactor, element, etc.
- Function parameters: index, baseDelay, message, duration, etc.
- Return values: calculated delays, formatted strings, promises, objects
*/