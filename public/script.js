document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update active tab pane
            tabPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // Email form handling
    const emailForm = document.getElementById('emailForm');
    const notificationForm = document.getElementById('notificationForm');
    const messageDiv = document.getElementById('message');
    const loader = document.getElementById('loader');
    const loaderText = document.getElementById('loaderText');
    
    emailForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        await handleEmailSubmit();
    });
    
    notificationForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        await handleNotificationSubmit();
    });
    
    async function handleEmailSubmit() {
        // Get form data
        const formData = new FormData(emailForm);
        const data = {
            to: formData.get('to'),
            subject: formData.get('subject'),
            body: formData.get('body')
        };
        
        // Hide any previous messages and show loader
        messageDiv.classList.add('hidden');
        loaderText.textContent = 'Sending email...';
        loader.classList.remove('hidden');
        emailForm.querySelector('button').disabled = true;
        
        try {
            // Send email
            const response = await fetch('/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            // Hide loader
            loader.classList.add('hidden');
            emailForm.querySelector('button').disabled = false;
            
            // Display message
            if (result.success) {
                showMessage(result.message, 'success');
                emailForm.reset();
            } else {
                showMessage(result.message, 'error');
            }
        } catch (error) {
            // Hide loader
            loader.classList.add('hidden');
            emailForm.querySelector('button').disabled = false;
            
            showMessage('An error occurred while sending the email: ' + error.message, 'error');
        }
    }
    
    async function handleNotificationSubmit() {
        // Get form data
        const formData = new FormData(notificationForm);
        const data = {
            type: formData.get('type'),
            target: formData.get('target'),
            title: formData.get('title'),
            body: formData.get('body')
        };
        
        // Hide any previous messages and show loader
        messageDiv.classList.add('hidden');
        loaderText.textContent = 'Sending notification...';
        loader.classList.remove('hidden');
        notificationForm.querySelector('button').disabled = true;
        
        try {
            // Send notification
            const response = await fetch('/send-notification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            // Hide loader
            loader.classList.add('hidden');
            notificationForm.querySelector('button').disabled = false;
            
            // Display message
            if (result.success) {
                showMessage(result.message, 'success');
                notificationForm.reset();
            } else {
                showMessage(result.message, 'error');
            }
        } catch (error) {
            // Hide loader
            loader.classList.add('hidden');
            notificationForm.querySelector('button').disabled = false;
            
            showMessage('An error occurred while sending the notification: ' + error.message, 'error');
        }
    }
    
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = 'message ' + type;
        messageDiv.classList.remove('hidden');
        
        // Scroll to message
        messageDiv.scrollIntoView({ behavior: 'smooth' });
    }
});
