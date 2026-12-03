
// TP : FONCTIONS JAVASCRIPT


// 1. FONCTIONS DE MANIPULATION DE CHAÎNES


// 1.1 Inverser une chaîne
function inverserChaine(chaine) {
    return chaine.split("").reverse().join("");
}

console.log("1. Inverser une chaîne :");
console.log(inverserChaine("Bonjour"));


// 1.2 Compter les caractères
function compterCaracteres(chaine) {
    return chaine.length;
}

console.log("\n2. Compter les caractères :");
console.log(compterCaracteres("Bonjour"));


// 1.3 Mettre la première lettre de chaque mot en majuscule
function mettreEnMajuscule(phrase) {
    return phrase
        .toLowerCase()
        .split(" ")
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(" ");
}

console.log("\n3. Mettre les mots en majuscule :");
console.log(mettreEnMajuscule("bonjour tout le monde"));



// 2. FONCTIONS SUR LES TABLEAUX


// 2.1 Trouver le maximum
function trouverMaximum(tableau) {
    if (tableau.length === 0) {
        return "Le tableau est vide";
    }
    return Math.max(...tableau);
}

console.log("\n4. Trouver le maximum :");
console.log(trouverMaximum([10, 5, 20, 8, 15]));


// 2.2 Trouver le minimum
function trouverMinimum(tableau) {
    if (tableau.length === 0) {
        return "Le tableau est vide";
    }
    return Math.min(...tableau);
}

console.log("\n5. Trouver le minimum :");
console.log(trouverMinimum([10, 5, 20, 8, 15]));


// 2.3 Calculer la somme d'un tableau
function sommeTableau(tableau) {
    let somme = 0;

    for (let i = 0; i < tableau.length; i++) {
        somme += tableau[i];
    }

    return somme;
}

console.log("\n6. Somme du tableau :");
console.log(sommeTableau([10, 5, 20, 8, 15]));


// 2.4 Filtrer un tableau selon une condition
function filtrerTableau(tableau, condition) {
    return tableau.filter(condition);
}

console.log("\n7. Filtrer un tableau :");
console.log(filtrerTableau([5, 12, 8, 20, 3, 15], nombre => nombre > 10));



// 3. FONCTIONS MATHÉMATIQUES


// 3.1 Calculer la factorielle
function factorielle(n) {
    if (!Number.isInteger(n) || n < 0) {
        return "Veuillez entrer un entier positif ou nul";
    }

    let resultat = 1;

    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }

    return resultat;
}

console.log("\n8. Factorielle :");
console.log(factorielle(5));


// 3.2 Vérifier si un nombre est premier
function estPremier(n) {
    if (!Number.isInteger(n) || n < 2) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("\n9. Vérification d'un nombre premier :");
console.log(estPremier(7));
console.log(estPremier(10));


// 3.3 Générer la suite de Fibonacci
function fibonacci(n) {
    if (!Number.isInteger(n) || n < 0) {
        return "Veuillez entrer un entier positif ou nul";
    }

    let suite = [];
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        suite.push(a);

        let suivant = a + b;
        a = b;
        b = suivant;
    }

    return suite;
}

console.log("\n10. Suite de Fibonacci :");
console.log(fibonacci(10));


// FIN DU TP


console.log("\nTous les exercices sont terminés !");