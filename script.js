document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.documentElement; // On cible <html> pour changer l'attribut data-theme

    // Définir les thèmes disponibles
    const themes = ['blue', 'yellow', 'green', 'red', 'purple'];
    let currentThemeIndex = 0; // Le thème bleu est à l'index 0 (par défaut)

    // Appliquer le premier thème (bleu) au chargement
    body.setAttribute('data-theme', themes[currentThemeIndex]);


    themeToggle.addEventListener('click', () => {
        // Passer au thème suivant dans la liste
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;

        // Récupérer le nom du nouveau thème
        const nextTheme = themes[currentThemeIndex];

        // Mettre à jour l'attribut data-theme sur l'élément <html>
        body.setAttribute('data-theme', nextTheme);
    });

    // Optionnel : Gestion de la soumission du formulaire
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche la page de se recharger
        alert('Merci pour votre message ! Je vous répondrai bientôt.');
        contactForm.reset(); // Vide les champs du formulaire
    });

});