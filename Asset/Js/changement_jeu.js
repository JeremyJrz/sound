const jeu1 = document.getElementById("jeu_1");
const jeu2 = document.getElementById("jeu_2");
const compte = document.querySelectorAll(".btn_acceder_au_compte");


const pageCompte = document.getElementById("page_compte");

const btnChangerJeu = document.getElementById("btn_changer_jeu");
const btn_connexion = document.getElementById("btn_connexion");
const btn_inscription = document.getElementById("btn_inscription");


const page_connexion = document.getElementById("page_connexion");
const page_inscription = document.getElementById("page_inscription");



let jeuActuel = 1;
let affichageCompte = false;

function tout_pas_afficher () {
    jeu1.style.display = "none";
    jeu2.style.display = "none";
    pageCompte.style.display = "none";
    page_connexion.style.display = "none";
    page_inscription.style.display = "none";
}

btnChangerJeu.addEventListener("click", () => {

    tout_pas_afficher ()
    if (jeuActuel === 1) {


        jeu2.style.display = "grid";

        jeuActuel = 2;

    } else {

        jeu1.style.display = "grid";


        jeuActuel = 1;

    }

});


compte.forEach(bouton => {

    bouton.addEventListener("click", () => {

        tout_pas_afficher ()
        if (!affichageCompte) {

            pageCompte.style.display = "grid";

            affichageCompte = true;

        } else {
            if (jeuActuel === 1) {

                jeu1.style.display = "grid";

            } else {

                jeu2.style.display = "grid";

            }

            affichageCompte = false;
        }

    });

});



if (btn_connexion) {

    btn_connexion.addEventListener("click", () => {

        tout_pas_afficher();

        page_connexion.style.display = "grid";

    });

}

if (btn_inscription) {

    btn_inscription.addEventListener("click", () => {

        tout_pas_afficher();

        page_inscription.style.display = "grid";

    });

}

const params = new URLSearchParams(window.location.search);

if (params.get("connexion") === "1") {

    tout_pas_afficher();

    page_connexion.style.display = "grid";
}