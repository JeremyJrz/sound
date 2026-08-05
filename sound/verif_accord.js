let btn_changer_accord = document.getElementById("btn_changer_accord");
let btn_verif = document.getElementById("btn_verif");
let text_verif = document.getElementById("text_verif");
let score = document.getElementById("score");
let level1 = document.getElementById("btn_level1");
let level2 = document.getElementById("btn_level2");


let score_val = 0;
let peut_verif = 1;
let level = 1;
let accord_actu;
let indice = 0;
changer_accord()





function changer_accord() {

    
    let liste_actu = [];

    for (let i = 0; i < list_accord.length; i++) {

            if (list_accord[i].level == level) {
                liste_actu.push(list_accord[i]);
            }

        }

    console.log(liste_actu);
    console.log(liste_actu.length);
    console.log(list_accord[0]);
    accord_actu = liste_actu[Math.floor(Math.random() * liste_actu.length)];

    accord.textContent = accord_actu.nom;
}




function verification_accord() {

    if (peut_verif == 1) {
    text_verif.textContent = accord_actu.notes;
    
    if (acc.replace(/ /g, "") == accord_actu.notes.replace(/ /g, "")) {
        score_val = score_val + 1; }
    else {score_val = 0;}
    
    score.textContent = "Score : " + score_val;
    peut_verif =0;
    }
}


btn_changer_accord.addEventListener("click", function() 
{
    verification_accord()
    changer_accord();
    reset_entree();
    text_verif.textContent = "* * *";
    peut_verif =1;
})

btn_verif.addEventListener("click", function(){

    verification_accord()
})


btn_level1.addEventListener("click", function() { level = 1})
btn_level2.addEventListener("click", function() { level = 2})
