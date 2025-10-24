console.log("-- Partie 1 - Afficher toutes les notes")
let notes = [
  [85, 72, 90, 85], // Étudiant 1
  [60, 68, 75, 80], // Étudiant 2
  [95, 88, 90, 91], // Étudiant 3
  [45, 52, 60, 65], // Étudiant 4
];
let matières = ["Outils informatiques", "Fonctionnement de l'ordinateur", "Design Web", "Programmation 1"];
console.log("Résultat des étudiants")
let étudiants = ["Étudiant 1 : ", "Étudiant 2 : ", "Étudiant 3 : ", "Étudiant 4 : "]
for (let i=0; i<=4; i++) {
        console.log(étudiants[i] + notes[i]);
}
console.log("-- Partie 2 -  Calculer la moyenne de chaque étudiant")
let moyennes = [];

for (let i = 0; i < notes.length; i++) {
  let somme = 0;
  for (let j = 0; j < notes[i].length; j++) {
    somme += notes[i][j];
  }
  let moyenne = Math.round(somme / notes[i].length);
  moyennes.push(moyenne);
}
console.log("Moyenne des étudiants")
for (let i = 0; i<notes.length;i++){
console.log(étudiants[i] + moyennes[i]+"%");    
}
console.log("-- Partie 3 - Trouver les étudiants qui ont ")
let réussites = [];
let échecs = []; 
moyennes.forEach((moyenne, index) => {
  if (moyenne >= 60) {
    réussites.push(index + 1);
  } else {
    échecs.push(index + 1);
  }
});
console.log("Étudiants ayant réussi : " + réussites);
console.log("Étudiants en situation d'échec : " + échecs);
console.log("\n-- Partie 4 - Calculer la moyenne par cours");
let Matières = ["Outils informatiques", "Fonctionnement de l'ordinateur", "Design Web", "Programmation 1"];
for (let j = 0; j < Matières.length; j++) {
  let sommeMatière = 0;
  for (let i = 0; i < notes.length; i++) {
    sommeMatière += notes[i][j];
  }
  moyenneMatière = Math.round(sommeMatière / notes.length);
  console.log(`${Matières[j]} : ${moyenneMatière}%`);
}