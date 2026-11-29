let music = document.getElementById("music");
const musicBtn = document.getElementById("btn_music");
const main = document.querySelector("main");
const projet_actuel = main.dataset.projet;
const progression = document.getElementById("progression");
const tempsActuel = document.getElementById("temps_actuel");
const tempsTotal = document.getElementById("temps_total");
let titre_musique = document.getElementById("musique_en_cours")


let musique_precedente = document.getElementById("musique_precedente");
let musique_suivante = document.getElementById("musique_suivante");
let affichage_musique_en_cours = document.getElementById("musique_en_cours");


let musique_actuelle = 0;
let musique_en_cours = false;


const projets = {
    Aitken : [
        ["Knock on Wood", "../Asset/Musique/V32_Tous_du_bois.mp3"],
        ["Corpse Bride", "../Asset/Musique/V_32_Corpse_Bride.mp3"],
        ["Pas dans l'ep","../Asset/Musique/test_musique_1_for_2.mp3"],
        ],

    ChainsawMan : [
        ["Cover Chainsawman", "../Asset/Musique/musique_cover_chainsaw.mp3"],
    ],

    SleepBound : [
        ["Usine chill", "../Asset/Musique/SleepBound/usine-chill.mp3"],
        ["Musique de fin", "../Asset/Musique/SleepBound/V1-Musique-de-la-fin.mp3"],
        ["alien trailer","../Asset/Musique/SleepBound/V2-alien-trailer.mp3"],
        ["Bande annonce","../Asset/Musique/SleepBound/V2Band-annonce-2.mp3"],
        ],
        
    House : [
        ["Stay In One Moment ", "../Asset/Musique/V1-stay-in-one-moment-126.mp3"],
    ],

    Oath_Of_Sin : [
        ["Stay In One Moment ", "../Asset/Musique/V1-stay-in-one-moment-126.mp3"],
    ],
        

};

const set_actuel = projets[projet_actuel];
// Charge la musique
function chargerMusique() {

    music.src = set_actuel[musique_actuelle][1];

    affichage_musique_en_cours.textContent =
        set_actuel[musique_actuelle][0];

}


// Charge la première musique
chargerMusique();


function lancer_ou_non() {

    if (musique_en_cours == true) {
        music.play();
    }

}


musique_precedente.addEventListener("click", function() {

    musique_actuelle--;

    if (musique_actuelle < 0) {
        musique_actuelle = set_actuel.length - 1;
    }

    chargerMusique();

    lancer_ou_non();

});


musique_suivante.addEventListener("click", function() {

    musique_actuelle++;

    if (musique_actuelle >= set_actuel.length) {
        musique_actuelle = 0;
    }

    chargerMusique();

    lancer_ou_non();

});


function toggleMusic() {
    if (music.paused) {

        music.play();
        musique_en_cours = true;
        musicBtn.textContent = "⏸️";


    } else {

        music.pause();
        musique_en_cours = false;
        musicBtn.textContent = "▶️";
    }
}



function toggleMute() {

    const music = document.getElementById("music");
    const btn_volume = document.getElementById("btn_volume");

    music.muted = !music.muted;

    if (music.muted) {
        btn_volume.textContent = "🔇";
    } else {
        btn_volume.textContent = "🔊";
    }
}

music.volume = 0.5;

function changerVolume(valeur) {
    music.volume = valeur / 100;
    document.getElementById("volumeText").textContent = valeur + "%";
}



// Quand la musique avance
music.addEventListener("timeupdate", () => {

    if (!music.duration) return;

    progression.value = (music.currentTime / music.duration) * 100;

    tempsActuel.textContent = formaterTemps(music.currentTime);
    tempsTotal.textContent = formaterTemps(music.duration);

});


// Quand on déplace la barre
progression.addEventListener("input", () => {

    if (!music.duration) return;

    music.currentTime =
        (progression.value / 100) * music.duration;

});


// Transforme les secondes en "minutes:secondes"
function formaterTemps(secondes) {

    const minutes = Math.floor(secondes / 60);
    const secondesRestantes = Math.floor(secondes % 60);

    return minutes + ":" +
        secondesRestantes.toString().padStart(2, "0");
}


