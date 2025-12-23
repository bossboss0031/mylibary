document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (username === '' || password === '') {
            alert('Please enter both username and password.');
            return;
        }

        // Simulating a login API call
        // In a real app, this would be a fetch/axios request
        State.login(username);

        // Success simulation
        alert(`Welcome back, ${username}! Redirecting to your library...`);

        // Redirect to the Library Page
        window.location.href = 'library.html';
    });
});
