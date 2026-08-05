let A = document.getElementById("A");
let B = document.getElementById("B");
let C = document.getElementById("C");
let D = document.getElementById("D");
let E = document.getElementById("E");
let F = document.getElementById("F");
let G = document.getElementById("G");
let bemol = document.getElementById("bemol");
let dieze = document.getElementById("dieze");
let entree = document.getElementById("entree");
let supp = document.getElementById("supp");
let reset = document.getElementById("reset")


let acc ="";

function ajouter(texte) {
    acc += texte;
    entree.textContent = acc;
}

A.addEventListener("click", function() {ajouter(" A")})

B.addEventListener("click", function() {ajouter(" B")})

C.addEventListener("click", function() {ajouter(" C")})

D.addEventListener("click", function() {ajouter(" D")})

E.addEventListener("click", function() {ajouter(" E")})

F.addEventListener("click", function() {ajouter(" F")})

G.addEventListener("click", function() {ajouter(" G")})

bemol.addEventListener("click", function() {ajouter("b")})


dieze.addEventListener("click", function() {ajouter("#")})

supp.addEventListener("click", function() {
acc = acc.slice(0,-1).trimEnd();
entree.textContent = acc;
})

function reset_entree() {
    acc = "";
    entree.textContent = acc;

}
reset.addEventListener("click",function(){ reset_entree()})