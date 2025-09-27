function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    const correctPassword = "aa";
    const errorMessage = document.getElementById('error-message');

    console.log("Mot de passe saisi: ", password);

    if (password === correctPassword) {
        console.log('Le mot de passe est correct, redirection en cours..');
        window.location.href = "choix.html";
    } else {
        console.log('Veuillez ressayer');
        errorMessage.style.display = 'block';
    }
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('passwordInput');
    const toggleIcon = document.querySelector('.toggle-password');

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleIcon.textContent = '🙈';
    } else {
        passwordInput.type = "password";
        toggleIcon.textContent = '👁️';
    }
}