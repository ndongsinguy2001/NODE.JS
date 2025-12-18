const fs = require('fs');

// Création du fichier welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// Lecture du fichier welcome.txt
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);
