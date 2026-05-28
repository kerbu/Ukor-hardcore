document.addEventListener("DOMContentLoaded", () => {
    // 1. Očitavanje i kreiranje promenljivih za navigaciju
    const linkPocetna = document.getElementById('nav-pocetna');
    const linkTurneja = document.getElementById('nav-turneja');
    const linkGalerija = document.getElementById('nav-galerija');

    // 2. Očitavanje promenljivih za same sekcije
    const sekcijaPocetna = document.getElementById('sekcija-pocetna');
    const sekcijaTurneja = document.getElementById('sekcija-turneja');
    const sekcijaGalerija = document.getElementById('sekcija-galerija');

    // Metoda za brisanje klase (uklanja 'aktivna' sa svih stranica)
    function sakrijSve() {
        sekcijaPocetna.classList.remove('aktivna');
        sekcijaTurneja.classList.remove('aktivna');
        sekcijaGalerija.classList.remove('aktivna');
    }

    // Dodavanje osluškivača događaja (EventListener)
    linkPocetna.addEventListener('click', function(event) {
        event.preventDefault(); // Sprečava difoltno ponašanje
        sakrijSve();
        sekcijaPocetna.classList.add('aktivna'); // Dodaje klasu aktivan
    });

    linkTurneja.addEventListener('click', function(event) {
        event.preventDefault();
        sakrijSve();
        sekcijaTurneja.classList.add('aktivna');
    });

    linkGalerija.addEventListener('click', function(event) {
        event.preventDefault();
        sakrijSve();
        sekcijaGalerija.classList.add('aktivna');
    });
});