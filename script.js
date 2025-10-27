document.addEventListener('DOMContentLoaded', () => {

    // Gestion de la soumission du formulaire
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche la page de se recharger
        alert('Merci pour votre message ! Je vous répondrai bientôt.');
        contactForm.reset(); // Vide les champs du formulaire
    });

});