// script.js
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Merci ! Votre message a été envoyé 😊");
    form.reset();
});
