const prompt = require('prompt-sync')()
const {question} = require("./Question")

// Création de questions selon le modèle de classe importé

let questionOne = new question("Question 1", "Littérature", "Qui a écrit 'Les Misérables' ?", ["Alphonse Daudet", "Victor Hugo", "Guy de Maupassant", "Emile Zola"], 2, [1, 3, 4], 1)
let questionTwo = new question("Question 2", "Sports", "Combien de fois la France a-t-elle remporté la Coupe du monde de football ?", ["0 fois", "1 fois", "2 fois", "3 fois"], 3, [1, 2, 4], 1)
let questionThree = new question("Question 3", "Gastronomie", "Quel plat savoyard est à base de pommes de terre et de reblochon ?", ["La choucroûte", "La bouillabaisse", "Le cassoulet", "La tartiflette"], 4, [1, 2, 3], 1)
let questionFour = new question("Question 4", "Culture générale", "En France, quelle forme a le panneau routier 'STOP' ?", ["Un pentagone", "Un hexagone", "Un octogone", "Un décagone"], 3, [1, 2, 4], 1)
let questionFive = new question("Question 5", "Arts", "Qui a peint 'La Joconde' ?", ["Léonard de Vinci", "Pablo Picasso", "Claude Monet", "Salvador Dali"], 1, [2, 3, 4], 1)

// Création des variables utiles au programme

let questionsArray = [questionOne, questionTwo, questionThree, questionFour, questionFive]
let userAnswer = 0
let score = 0

// Boucle affichant chaque question l'une après l'autre dans l'ordre du tableau

for (let i = 0; i < questionsArray.length; i++) {
    console.log(`\n\x1b[30m\x1b[4m\x1b[47m  ${questionsArray[i].name}  \x1b[0m`)
    console.log(`\n\x1b[3m${questionsArray[i].subject}\x1b[0m`)
    console.log(`\n\x1b[1m${questionsArray[i].query}\x1b[0m`)
    console.log(`\n1 - ${questionsArray[i].answers[0]}\n2 - ${questionsArray[i].answers[1]}\n3 - ${questionsArray[i].answers[2]}\n4 - ${questionsArray[i].answers[3]}\n`)
    while (true) {  // Boucle secondaire traitant l'entrée de l'utilisateur comme bonne réponse, mauvaise réponse ou entrée invalide
        userAnswer = parseFloat(prompt("Quelle est votre réponse ? "))
        if (userAnswer == questionsArray[i].correctAnswer) {
            score += questionsArray[i].points
            console.log("\n\x1b[32mBonne réponse, vous marquez 1 point.\x1b[0m")
            break
        } else if (userAnswer == questionsArray[i].wrongAnswers[0] || userAnswer == questionsArray[i].wrongAnswers[1] || userAnswer == questionsArray[i].wrongAnswers[2]) {
            console.log("\n\x1b[31mMauvaise réponse, vous ne marquez pas de point.\x1b[0m")
            break
        } else {
            console.log("Choix invalide, entrez un chiffre entre 1 et 4");
        }
    }
}

console.log(`\nLe quiz est terminé, vous avez totalisé \x1b[33m\x1b[1m${score} points\x1b[0m.`); // Affichage du score final
