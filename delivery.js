
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const signInBtn = document.querySelector('.sign-in-btn');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});


signInBtn.addEventListener('click', () => {
    openModal('signInModal');
});


function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
}


function openRequestModal() {
    openModal('requestModal');
}

function openTrackingModal() {
    openModal('trackingModal');
}

function openHistoryModal() {
    openModal('historyModal');
}

function openCourierModal() {
    openModal('courierModal');
}

function openSignUpModal() {
    closeModal('signInModal');
    
    alert('Sign-up functionality would be implemented here.');
}
window.addEventListener('click', (e) => {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
});


document.addEventListener('DOMContentLoaded', () => {
    
    const requestForm = document.querySelector('.delivery-form');
    if (requestForm) {
        requestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleDeliveryRequest(requestForm);
        });
    }
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleContactSubmission(contactForm);
        });
    }
    const courierForm = document.querySelector('.courier-form');
    if (courierForm) {
        courierForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleCourierApplication(courierForm);
        });
    }

  
    const signInForm = document.querySelector('.signin-form');
    if (signInForm) {
        signInForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSignIn(signInForm);
        });
    }
});


function handleDeliveryRequest(form) {
    const formData = new FormData(form);
    const requestData = {
        pickup: form.querySelector('input[placeholder="Enter pickup address"]').value,
        dropoff: form.querySelector('input[placeholder="Enter delivery address"]').value,
        itemType: form.querySelector('select').value,
        deliveryTime: form.querySelectorAll('select')[1].value,
        notes: form.querySelector('textarea').value
    };

    showNotification('success', 'Delivery request submitted successfully! You will receive a confirmation email shortly.');
    
   
    const trackingNumber = 'DS' + Date.now().toString().slice(-8);
    
    const deliveries = JSON.parse(localStorage.getItem('deliveries') || '[]');
    deliveries.push({
        id: trackingNumber,
        ...requestData,
        status: 'pending',
        date: new Date().toISOString()
    });
    localStorage.setItem('deliveries', JSON.stringify(deliveries));
    
   
    setTimeout(() => {
        alert(`Your tracking number is: ${trackingNumber}`);
    }, 1000);
    
    closeModal('requestModal');
    form.reset();
}

function handleContactSubmission(form) {
    const name = form.querySelector('input[placeholder="Your Name"]').value;
    const email = form.querySelector('input[placeholder="Your Email"]').value;
    const message = form.querySelector('textarea').value;

    showNotification('success', `Thank you ${name}! Your message has been sent. We'll get back to you soon.`);
    form.reset();
}


function handleCourierApplication(form) {
    const formData = {
        name: form.querySelector('input[placeholder="Enter your full name"]').value,
        email: form.querySelector('input[placeholder="Enter your email"]').value,
        phone: form.querySelector('input[placeholder="Enter your phone number"]').value,
        vehicle: form.querySelector('select').value,
        areas: form.querySelector('textarea').value
    };

   
    showNotification('success', 'Your courier application has been submitted! We will review it and contact you within 24 hours.');
    closeModal('courierModal');
    form.reset();
}

function handleSignIn(form) {
    const email = form.querySelector('input[type="email"]').value;
    const password = form.querySelector('input[type="password"]').value;

   
    if (email && password) {
        showNotification('success', 'Sign in successful! Welcome back.');
        closeModal('signInModal');
      
        signInBtn.textContent = 'Dashboard';
        signInBtn.onclick = () => {
            alert('Dashboard functionality would be implemented here.');
        };
        
        form.reset();
    } else {
        showNotification('error', 'Please fill in all fields.');
    }
}

function trackOrder() {
    const trackingNumber = document.getElementById('trackingNumber').value.trim();
    const resultDiv = document.getElementById('trackingResult');
    
    if (!trackingNumber) {
        showNotification('error', 'Please enter a tracking number.');
        return;
    }

    const deliveries = JSON.parse(localStorage.getItem('deliveries') || '[]');
    const delivery = deliveries.find(d => d.id === trackingNumber);

    if (delivery) {
        const statusMap = {
            'pending': 'Order received and being processed',
            'picked-up': 'Package picked up and in transit',
            'in-transit': 'Package is on the way to destination',
            'delivered': 'Package delivered successfully'
        };

        resultDiv.innerHTML = `
            <div style="text-align: left; padding: 1rem; background: white; border-radius: 8px; margin-top: 1rem;">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">Tracking Details</h4>
                <p><strong>Tracking ID:</strong> ${delivery.id}</p>
                <p><strong>From:</strong> ${delivery.pickup}</p>
                <p><strong>To:</strong> ${delivery.dropoff}</p>
                <p><strong>Status:</strong> <span class="status ${delivery.status}">${statusMap[delivery.status] || 'Unknown'}</span></p>
                <p><strong>Item Type:</strong> ${delivery.itemType}</p>
                <p><strong>Date:</strong> ${new Date(delivery.date).toLocaleDateString()}</p>
            </div>
        `;
    } else
         {
        const statuses = ['pending', 'picked-up', 'in-transit', 'delivered'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const statusMessages = {
            'pending': 'Your order has been received and is being processed.',
            'picked-up': 'Your package has been picked up and is in transit.',
            'in-transit': 'Your package is on the way to its destination.',
            'delivered': 'Your package has been delivered successfully.'
        };

        resultDiv.innerHTML = `
            <div style="text-align: left; padding: 1rem; background: white; border-radius: 8px; margin-top: 1rem;">
                <h4 style="color: var(--primary-green); margin-bottom: 1rem;">Tracking Details</h4>
                <p><strong>Tracking ID:</strong> ${trackingNumber}</p>
                <p><strong>Status:</strong> <span class="status ${randomStatus}">${statusMessages[randomStatus]}</span></p>
                <p><strong>Last Updated:</strong> ${new Date().toLocaleString()}</p>
                <div style="margin-top: 1rem; padding: 1rem; background: var(--light-green); border-radius: 5px;">
                    <p style="margin: 0; color: var(--dark-green);">
                        <i class="fas fa-info-circle"></i> 
                        For real-time updates, please keep this tracking number for reference.
                    </p>
                </div>
            </div>
        `;
    }
}


function showNotification(type, message) {
    
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; font-size: 1.2rem; cursor: pointer; margin-left: auto;">&times;</button>
    `};