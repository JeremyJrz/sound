
const modeles_Aitken = [
    "../Asset/Model/Perso_AitkenV6.glb",
    "../Asset/Model/GuitareV6.glb"
];

let index = 0;

function suivantModele_Aitken() {
    index = (index + 1) % modeles_Aitken.length;
    document.getElementById("viewer").src = modeles_Aitken[index];
}

function precedentModele_Aitken() {
    index = (index - 1 + modeles_Aitken.length) % modeles_Aitken.length;
    document.getElementById("viewer").src = modeles_Aitken[index];
}



const modeles_chainsaw = [
    "../Asset/Model/marguerrite.glb",
];


function suivantModele_chainsaw() {
    index = (index + 1) % modeles_chainsaw.length;
    document.getElementById("viewer").src = modeles_chainsaw[index];
}

function precedentModele_chainsaw() {
    index = (index - 1 + modeles_chainsaw.length) % modeles_chainsaw.length;
    document.getElementById("viewer").src = modeles_chainsaw[index];
}

const modeles_SleepBound = [
    "../Asset/Model/modele_sleepbound1.glb",
];

function suivantModele_sleepbound() {
    index = (index + 1) % modeles_SleepBound.length;
    document.getElementById("viewer").src = modeles_SleepBound[index];
}

function precedentModele_sleepbound() {
    index = (index - 1 + modeles_SleepBound.length) % modeles_SleepBound.length;
    document.getElementById("viewer").src = modeles_SleepBound[index];
}