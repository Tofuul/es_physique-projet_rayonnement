let menuOpen = false;

/* OUVERTURE / FERMETURE MENU */

function openMenu(){

    const sidebar = document.getElementById("sidebar");

    if(menuOpen === false){

        sidebar.style.left = "0px";

        menuOpen = true;
    }

    else{

        sidebar.style.left = "-300px";

        menuOpen = false;
    }
}

/* GESTION DES SAISONS */

function changeSeason(){

    const slider = document.getElementById("seasonSlider").value;

    const seasonText = document.getElementById("seasonText");

    /* PRINTEMPS */

    if(slider == 1){

        seasonText.innerHTML = `

        <h3>🌸 Printemps </h3>

        <p>

        Le printemps à Athènes est doux et agréable. Les températures augmentent progressivement mais restent agréable et l’ensoleillement devient plus important avec des journées plus longues qu'en hiver.

        </p>

        `;
    }

    /* ÉTÉ */

    if(slider == 2){

        seasonText.innerHTML = `

        <h3>☀️ Été</h3>

        <p>

        Les étés à Athènes sont généralement caractérisés par des températures élevées de jour et des nuits fraîches. Pendant les mois de juillet et août, la température moyenne maximale à Athènes est de 33,5°C et la température minimale est inférieure à 21°C. Durant l'été, contrairement aux mois les plus froids, la possibilité de pluie est quasiment nulle, avec une moyenne inférieure à deux jours de pluie pendant les mois de juillet et août.

        </p>

        `;
    }

    /* AUTOMNE */

    if(slider == 3){

        seasonText.innerHTML = `

        <h3>🍂 Automne</h3>

        <p>

        Les températures diminuent progressivement mais restent agréables. Les journées deviennent plus courtes mais restent plus longue qu'en hiver et l’énergie solaire reçue diminue.

        </p>

        `;
    }

    /* HIVER */

    if(slider == 4){

        seasonText.innerHTML = `

        <h3>❄️ Hiver</h3>

        <p>

        Les hivers à Athènes sont doux et la probabilité qu'il pleuve est assez élevée. Les températures minimales moyennes durant les mois les plus froids ne sont généralement pas inférieures à 5°C, atteignant des moyennes maximales de 18°C en novembre. De novembre à mars, les pluies sont très fréquentes, avec une moyenne de plus de douze jours de pluie pendant quelques mois, bien qu'il s'agisse généralement de pluies courtes et intermittentes.

        </p>

        `;
    }
}
const sections = document.querySelectorAll(".page");

function revealOnScroll(){

    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom){

            section.classList.add("visible");
        }

        else{

            section.classList.remove("visible");
        }

    });
}

window.addEventListener("scroll", revealOnScroll);

/* lancer une première fois au chargement */
revealOnScroll();

document.querySelectorAll("#sidebar a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("sidebar").style.left = "-300px";
        menuOpen = false;
    });
});


const slider = document.getElementById("seasonSlider");

function updateSliderBackground(value){

    const percent = ((value - 1) / 3) * 100;

    slider.style.background = `
        linear-gradient(
            to right,
            #4361ee 0%,
            #4361ee ${percent}%,
            #e0e0e0 ${percent}%,
            #e0e0e0 100%
        )
    `;
}

/* initialisation */
updateSliderBackground(slider.value);

/* mise à jour fluide */
slider.addEventListener("input", function(){

    updateSliderBackground(this.value);

    changeSeason(); // garde ton système existant
});