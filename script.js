const btn = document.getElementById('liquid-btn');
const emailInput = document.getElementById('email-input');

btn.addEventListener('click', () => {
    // 1. Validation Logic
    // If input is empty or missing an @, trigger the shake
    if (emailInput.value === "" || !emailInput.value.includes('@')) {
        
        emailInput.classList.add('input-error');
        
        // Remove class after 400ms (duration of animation) 
        // so it can be re-triggered on next click
        setTimeout(() => {
            emailInput.classList.remove('input-error');
        }, 400);

        return; // STOP the code here
    }

    // 2. Success Logic
    btn.querySelector('span').innerText = "Verifying...";
    btn.disabled = true; 
    
    setTimeout(() => {
        btn.style.background = "#22c55e"; // Success Green
        btn.style.color = "white";
        btn.querySelector('span').innerText = "Access Granted ✓";
    }, 1500);
});