// --- Custom Cursor Logic ---
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

// Check if device supports hover (don't run on mobile touch screens)
if (window.matchMedia("(hover: hover)").matches) {
  window.addEventListener('mousemove', function(e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Slight delay for the outline for a smooth trailing effect
    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
  });

  // Expand cursor on hoverable elements
  const hoverables = document.querySelectorAll('a, .hover-lift, .tilt-element, .project-card, .btn-primary, .social-btn');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursorOutline.style.backgroundColor = 'rgba(37, 99, 235, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorOutline.style.backgroundColor = 'transparent';
    });
  });
}

// --- 3D Vanilla Tilt Effect ---
const tiltElements = document.querySelectorAll('.tilt-element');

tiltElements.forEach(el => {
  // Only apply tilt on non-touch devices
  if (window.matchMedia("(hover: hover)").matches) {
    el.addEventListener('mousemove', (e) => {
      // Temporarily remove transition for instant follow
      el.style.transition = 'none';
      el.style.zIndex = '20';
      
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation (adjust the multiplier for more/less extreme tilt)
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      
      // Apply the 3D transform, keeping the base scale
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    el.addEventListener('mouseleave', () => {
      // Restore transition for smooth snapping back
      el.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      el.style.zIndex = '5';
      
      // Read original rotation from CSS variable or data attribute
      const baseRotation = el.style.getPropertyValue('--rotation') || '0deg';
      el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) rotate(${baseRotation}) scale3d(1, 1, 1)`;
    });
  }
});

// --- Scroll Reveal Animation ---
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;
  const elementVisible = 50;

  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    }
  });
}

window.addEventListener('load', reveal);
window.addEventListener("scroll", reveal);

// --- Smooth Scrolling for Navbar ---
document.querySelectorAll('.glass-nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// --- Magnetic Buttons ---
const magneticElements = document.querySelectorAll('.btn-primary, .social-btn, .project-card, .tool');
if (window.matchMedia("(hover: hover)").matches) {
  magneticElements.forEach(elem => {
    // Add transition for smooth return
    elem.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease';
    
    elem.addEventListener('mousemove', (e) => {
      // Remove transition during hover for instant follow
      elem.style.transition = 'none';
      const rect = elem.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Calculate intensity based on class
      let intensity = elem.classList.contains('project-card') ? 0.05 : 0.2;
      elem.style.transform = `translate(${x * intensity}px, ${y * intensity}px)`;
    });
    
    elem.addEventListener('mouseleave', () => {
      // Restore transition for smooth return
      elem.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease';
      elem.style.transform = 'translate(0px, 0px)';
    });
  });
}

// --- Parallax Background ---
const gridBg = document.querySelector('.bg-grid');
if (window.matchMedia("(hover: hover)").matches && gridBg) {
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    gridBg.style.transform = `translate(${x * -30}px, ${y * -30}px)`;
  });
}

// --- Copy to Clipboard (Terminal) ---
const copyBtn = document.getElementById('copy-json');
const profileJson = document.getElementById('profile-json');

if (copyBtn && profileJson) {
  copyBtn.addEventListener('click', () => {
    // Extract text content without HTML tags
    const textToCopy = profileJson.innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
      // Show success icon temporarily
      const originalIcon = copyBtn.innerHTML;
      copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #10b981;"></i>';
      setTimeout(() => {
        copyBtn.innerHTML = originalIcon;
      }, 2000);
    });
  });
}
