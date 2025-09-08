// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const submitBtn = form.querySelector('.form-submit');
    const originalBtnText = submitBtn.textContent;

    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Wysyłanie...';
        submitBtn.classList.add('loading');
        
        // Clear any previous error messages
        clearErrorMessages();
        
        try {
            // Get form data
            const formData = new FormData(form);
            
            // Convert to JSON
            const data = {};
            formData.forEach((value, key) => {
                if (key === 'newsletter' || key === 'privacy') {
                    data[key] = formData.has(key);
                } else {
                    data[key] = value;
                }
            });
            
            // Validate required fields
            if (!validateForm(data)) {
                throw new Error('Wszystkie wymagane pola muszą być wypełnione');
            }
            
            // Send to backend
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (!response.ok) {
                throw new Error(result.error || 'Wystąpił błąd podczas wysyłania');
            }
            
            // Success
            showSuccessMessage(result.message);
            form.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            showErrorMessage(error.message);
        } finally {
            // Reset submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            submitBtn.classList.remove('loading');
        }
    });
    
    // Form validation
    function validateForm(data) {
        const required = ['parent-name', 'child-name', 'phone', 'child-age', 'email', 'interest'];
        
        for (let field of required) {
            if (!data[field] || data[field].trim() === '') {
                showFieldError(field, 'To pole jest wymagane');
                return false;
            }
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFieldError('email', 'Nieprawidłowy format adresu email');
            return false;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\-\+\(\)]{9,}$/;
        if (!phoneRegex.test(data.phone)) {
            showFieldError('phone', 'Nieprawidłowy format numeru telefonu');
            return false;
        }
        
        // Privacy checkbox validation
        if (!data.privacy) {
            showFieldError('privacy', 'Musisz wyrazić zgodę na przetwarzanie danych osobowych');
            return false;
        }
        
        return true;
    }
    
    // Show field-specific error
    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName) || document.querySelector(`[name="${fieldName}"]`);
        if (field) {
            const formGroup = field.closest('.form-group');
            if (formGroup) {
                // Remove existing error message
                const existingError = formGroup.querySelector('.error-message');
                if (existingError) existingError.remove();
                
                // Add error class
                field.classList.add('error');
                formGroup.classList.add('has-error');
                
                // Add error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'error-message';
                errorDiv.textContent = message;
                formGroup.appendChild(errorDiv);
                
                // Scroll to first error
                if (!document.querySelector('.error-message')) {
                    field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }
    }
    
    // Clear all error messages
    function clearErrorMessages() {
        // Remove error classes and messages
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
        form.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Remove success/error notifications
        document.querySelectorAll('.form-notification').forEach(el => el.remove());
    }
    
    // Show success message
    function showSuccessMessage(message) {
        const notification = createNotification(message, 'success');
        form.parentNode.insertBefore(notification, form);
        
        // Auto-hide after 10 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 10000);
    }
    
    // Show error message
    function showErrorMessage(message) {
        const notification = createNotification(message, 'error');
        form.parentNode.insertBefore(notification, form);
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 8000);
    }
    
    // Create notification element
    function createNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentNode.parentNode.remove()">×</button>
            </div>
        `;
        return notification;
    }
    
    // Clear field errors on input
    form.addEventListener('input', function(e) {
        if (e.target.classList.contains('error')) {
            e.target.classList.remove('error');
            const formGroup = e.target.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('has-error');
                const errorMsg = formGroup.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();
            }
        }
    });
});