document.addEventListener("DOMContentLoaded", () => {
    
    const linkPocetna = document.getElementById('nav-pocetna');
    const linkTurneja = document.getElementById('nav-turneja');
    const linkGalerija = document.getElementById('nav-galerija');

    
    const sekcijaPocetna = document.getElementById('sekcija-pocetna');
    const sekcijaTurneja = document.getElementById('sekcija-turneja');
    const sekcijaGalerija = document.getElementById('sekcija-galerija');


    function sakrijSve() {
        sekcijaPocetna.classList.remove('aktivna');
        sekcijaTurneja.classList.remove('aktivna');
        sekcijaGalerija.classList.remove('aktivna');
    }


    linkPocetna.addEventListener('click', function(event) {
        event.preventDefault(); 
        sakrijSve();
        sekcijaPocetna.classList.add('aktivna');  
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
