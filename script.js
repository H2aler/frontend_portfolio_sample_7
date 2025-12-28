// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.1;
    outlineY += (mouseY - outlineY) * 0.1;
    
    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .project-card, .contact-btn');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.borderColor = 'transparent';
    });
    
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.borderColor = 'var(--primary-color)';
    });
});

// Terminal Typing Effect
const typingCommand = document.getElementById('typing-command');
const terminalOutput = document.getElementById('terminal-output');
const terminalBody = document.querySelector('.terminal-body');

const commands = [
    'whoami',
    'ls projects',
    'cat about.txt',
    'git status',
    'npm run dev'
];

const outputs = [
    'frontend-developer\nlocation: seoul\nstatus: available',
    'ecommerce-platform/\n  dashboard-app/\n  mobile-web-app/\n  design-system/',
    'Passionate frontend developer\nwith 5+ years of experience\nin building modern web applications.',
    'On branch main\nYour branch is up to date\nnothing to commit, working tree clean',
    '> portfolio@1.0.0 dev\n> vite\n\n  VITE v5.0.0  ready in 234 ms\n\n  ➜  Local:   http://localhost:5173/'
];

let currentCommandIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let isTypingCommand = true;
let isShowingOutput = false;
let outputCharIndex = 0;
let animationRunning = true;
let terminalTimeout = null;

function clearTerminalTimeout() {
    if (terminalTimeout) {
        clearTimeout(terminalTimeout);
        terminalTimeout = null;
    }
}

function typeCommand() {
    if (!animationRunning) return;
    
    clearTerminalTimeout();
    
    const currentCommand = commands[currentCommandIndex];
    
    if (isTypingCommand && !isDeleting) {
        // Typing command
        if (typingCommand) {
            typingCommand.textContent = currentCommand.substring(0, currentCharIndex + 1);
            // Add typing glow effect
            typingCommand.style.textShadow = '0 0 5px var(--terminal-text)';
            setTimeout(() => {
                if (typingCommand) {
                    typingCommand.style.textShadow = 'none';
                }
            }, 100);
            currentCharIndex++;
            
            if (currentCharIndex === currentCommand.length) {
                // Command complete, wait then show output
                terminalTimeout = setTimeout(() => {
                    isTypingCommand = false;
                    isShowingOutput = true;
                    outputCharIndex = 0;
                    if (terminalOutput) {
                        terminalOutput.textContent = '';
                        terminalOutput.style.opacity = '1';
                    }
                    typeOutput();
                }, 800);
                return;
            }
            
            terminalTimeout = setTimeout(typeCommand, 80);
        }
    } else if (isDeleting) {
        // Deleting command
        if (typingCommand) {
            typingCommand.textContent = currentCommand.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            
            if (currentCharIndex <= 0) {
                // Command deleted, move to next
                isDeleting = false;
                isTypingCommand = true;
                currentCharIndex = 0;
                currentCommandIndex = (currentCommandIndex + 1) % commands.length;
                
                if (terminalOutput) {
                    terminalOutput.textContent = '';
                    terminalOutput.style.opacity = '0';
                }
                
                // Wait before starting next command
                terminalTimeout = setTimeout(() => {
                    typeCommand();
                }, 500);
                return;
            }
            
            terminalTimeout = setTimeout(typeCommand, 40);
        }
    }
}

function typeOutput() {
    if (!animationRunning) return;
    
    clearTerminalTimeout();
    
    const currentOutput = outputs[currentCommandIndex];
    
    if (outputCharIndex < currentOutput.length) {
        const char = currentOutput[outputCharIndex];
        if (terminalOutput) {
            terminalOutput.textContent += char;
            // Add subtle glow effect for typing
            if (char !== '\n' && char !== ' ') {
                terminalOutput.style.textShadow = '0 0 3px var(--terminal-text)';
                setTimeout(() => {
                    if (terminalOutput) {
                        terminalOutput.style.textShadow = 'none';
                    }
                }, 50);
            }
        }
        outputCharIndex++;
        
        const speed = char === '\n' ? 150 : 40;
        terminalTimeout = setTimeout(typeOutput, speed);
    } else {
        // Output complete, wait then delete and move to next command
        terminalTimeout = setTimeout(() => {
            if (terminalOutput) {
                terminalOutput.style.opacity = '0';
            }
            terminalTimeout = setTimeout(() => {
                if (terminalOutput) {
                    terminalOutput.textContent = '';
                }
                isShowingOutput = false;
                isDeleting = true;
                typeCommand();
            }, 300);
        }, 3000);
    }
}

// Start terminal animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (typingCommand && terminalOutput) {
            typeCommand();
        }
    }, 1500);
});

// Also start if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            if (typingCommand && terminalOutput) {
                typeCommand();
            }
        }, 1500);
    });
} else {
    setTimeout(() => {
        if (typingCommand && terminalOutput) {
            typeCommand();
        }
    }, 1500);
}

// Hero Title Character Animation
const titleChars = document.querySelectorAll('.title-char');
titleChars.forEach((char, index) => {
    setTimeout(() => {
        char.classList.add('visible');
    }, index * 100);
});

// Number Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    entry.target.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.textContent = target;
                    entry.target.classList.add('counted');
                }
            };
            
            updateCounter();
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Project Cards Animation
const projectCards = document.querySelectorAll('.project-card');
const projectsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150);
        }
    });
}, { threshold: 0.1 });

projectCards.forEach(card => {
    projectsObserver.observe(card);
});

// Project Card Hover Effect
projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Skills Animation
const skillItems = document.querySelectorAll('.skill-item');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                
                const skillBar = entry.target.querySelector('.skill-bar');
                const skillPercent = entry.target.querySelector('.skill-percent');
                const width = skillBar.getAttribute('data-width');
                const percent = skillPercent.getAttribute('data-percent');
                
                skillBar.style.width = width + '%';
                
                // Animate percentage
                let currentPercent = 0;
                const increment = percent / 60;
                const percentInterval = setInterval(() => {
                    currentPercent += increment;
                    if (currentPercent >= percent) {
                        skillPercent.textContent = percent + '%';
                        clearInterval(percentInterval);
                    } else {
                        skillPercent.textContent = Math.floor(currentPercent) + '%';
                    }
                }, 25);
            }, index * 200);
        }
    });
}, { threshold: 0.3 });

skillItems.forEach(item => {
    skillsObserver.observe(item);
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to top on logo click
const logo = document.querySelector('.nav-logo');
if (logo) {
    logo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    logo.style.cursor = 'pointer';
}

// Contact Button Hover Effect
const contactButtons = document.querySelectorAll('.contact-btn');
contactButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        const arrow = btn.querySelector('.btn-arrow');
        arrow.style.transform = 'translateX(5px)';
    });
    
    btn.addEventListener('mouseleave', () => {
        const arrow = btn.querySelector('.btn-arrow');
        arrow.style.transform = 'translateX(0)';
    });
});

// Text Reveal Animation
const revealElements = document.querySelectorAll('.hero-description, .contact-text');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Current Year
document.getElementById('current-year').textContent = new Date().getFullYear();

// Section Title Animation
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    title.style.opacity = '0';
    title.style.transform = 'translateY(20px)';
    
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            }
        });
    }, { threshold: 0.3 });
    
    titleObserver.observe(title);
});

// Parallax Effect for Hero Stats
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroStats = document.querySelector('.hero-stats');
    
    if (heroStats && scrolled < window.innerHeight) {
        heroStats.style.transform = `translateY(${scrolled * 0.2}px)`;
        heroStats.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Random Glitch Effect on Title
const heroTitle = document.querySelector('.hero-title');
let glitchTimeout;

function glitchEffect() {
    const chars = heroTitle.querySelectorAll('.title-char');
    const randomChar = chars[Math.floor(Math.random() * chars.length)];
    
    if (randomChar) {
        randomChar.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
        randomChar.style.opacity = '0.5';
        
        setTimeout(() => {
            randomChar.style.transform = '';
            randomChar.style.opacity = '';
        }, 100);
    }
    
    glitchTimeout = setTimeout(glitchEffect, 3000 + Math.random() * 2000);
}

// Start glitch effect after title animation
setTimeout(() => {
    glitchEffect();
}, 2000);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Reset any active states
        projectCards.forEach(card => {
            card.style.transform = '';
        });
    }
});

// Terminal Click to Focus
const terminalWindow = document.querySelector('.terminal-window');
if (terminalWindow) {
    terminalWindow.addEventListener('click', () => {
        terminalWindow.style.borderColor = '#00ff00';
        terminalWindow.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.3)';
        setTimeout(() => {
            terminalWindow.style.borderColor = 'var(--border-color)';
            terminalWindow.style.boxShadow = 'none';
        }, 300);
    });
}
