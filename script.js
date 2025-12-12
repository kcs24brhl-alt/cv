// Smooth scroll behavior for any internal links (if added in future)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effect to sections
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    section.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    section.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Add print functionality
function addPrintButton() {
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '🖨️ Print CV';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 12px 24px;
        background: #000;
        color: #fff;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.3)';
    });
    
    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
    });
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printBtn);
}

// Initialize print button after page loads
window.addEventListener('load', addPrintButton);

// Add skill category hover effects
const skillCategories = document.querySelectorAll('.skill-category');
skillCategories.forEach(category => {
    category.addEventListener('mouseenter', function() {
        this.style.paddingLeft = '10px';
        this.style.borderLeft = '3px solid #000';
        this.style.transition = 'all 0.3s ease';
    });
    
    category.addEventListener('mouseleave', function() {
        this.style.paddingLeft = '0';
        this.style.borderLeft = 'none';
    });
});

// Console log for development
console.log('CV loaded successfully! 🎉');
console.log('Developed by: Rahul Sah');

// Keyboard shortcut for print (Ctrl+P or Cmd+P is handled by browser, this adds Ctrl+Shift+P)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        window.print();
    }
});