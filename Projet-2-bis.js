const prompt = require('prompt-sync')()
const {question} = require("./Question")

// Programmation d'une fonction qui va proposer à l'utilisateur de répondre puis va analyser sa réponse pour retourner
// s'il s'agit d'une bonne réponse, d'une mauvaise réponse ou d'une entrée invalide.
function correctAnswer(correctAnswer, wrongAnswersArray) {
    let userAnswer = 0
    while (true) {
        userAnswer = prompt("Quelle est votre réponse ? ")
        if (userAnswer == correctAnswer) {
            score++ // Incrémentation du score en cas de bonne réponse
            return "\nBonne réponse, vous marquez 1 point.\n"
        } else if (userAnswer == wrongAnswersArray[0] || userAnswer == wrongAnswersArray[1] || userAnswer == wrongAnswersArray[2]) {
            return "\nMauvaise réponse, vous ne marquez pas de point.\n"
        } else {
            console.log("\nCette réponse n'est pas valide. Choisissez une réponse entre 1 et 4.")
        }
    }
}

// Elaboration de nouvelles questions grâce au constructeur

let questionOne = new question(1, "Littérature", "Qui a écrit 'Les Misérables' ?", ["Alphonse Daudet", "Victor Hugo", "Guy de Maupassant", "Emile Zola"], 2, [1, 3, 4], 1)
let questionTwo = new question(2, "Sports", "Combien de fois la France a-t-elle remporté la Coupe du monde de football ?", ["0 fois", "1 fois", "2 fois", "3 fois"], 3, [1, 2, 4], 1)
let questionThree = new question(3, "Gastronomie", "Quel plat savoyard est à base de pommes de terre et de reblochon ?", ["La choucroûte", "La bouillabaisse", "Le cassoulet", "La tartiflette"], 4, [1, 2, 3], 1)
let questionFour = new question(4, "Culture générale", "En France, quelle forme a le panneau routier 'STOP' ?", ["Un pentagone", "Un hexagone", "Un octogone", "Un décagone"], 3, [1, 2, 4], 1)
let questionFive = new question(5, "Arts", "Qui a peint 'La Joconde' ?", ["Léonard de Vinci", "Pablo Picasso", "Claude Monet", "Salvador Dali"], 1, [2, 3, 4], 1)

// Création des variables utiles au programme

let score = 0
let game = true
let endGame = ""

console.log("\nBienvenue dans le quiz des champions !!\n\nVous devrez répondre à 5 questions, pour lesquelles vous aurez le choix entre 4 propositions dont une seule est correcte.\n\nÀ chaque question, vous devrez entrer votre choix en tapant 1, 2, 3 ou 4.\n\nChaque bonne réponse vous rapportera 1 point.\n\nJ'espère que vous êtes prêts, parce que ça commence tout de suite !");

while (game) {   // Boucle qui maintient le joueur en jeu tant que le quiz n'est pas fini
    console.log(`${questionOne.number}\n\n${questionOne.subject}\n\n${questionOne.name}\n\n1 - ${questionOne.answers[0]}\n2 - ${questionOne.answers[1]}\n3 - ${questionOne.answers[2]}\n4 - ${questionOne.answers[3]}\n`)
    console.log(correctAnswer(questionOne.correctAnswer, questionOne.wrongAnswers));    // Appel de la fonction d'analyse de réponse après chaque question

    console.log(`${questionTwo.number}\n\n${questionTwo.subject}\n\n${questionTwo.name}\n\n1 - ${questionTwo.answers[0]}\n2 - ${questionTwo.answers[1]}\n3 - ${questionTwo.answers[2]}\n4 - ${questionTwo.answers[3]}\n`)
    console.log(correctAnswer(questionTwo.correctAnswer, questionTwo.wrongAnswers));

    console.log(`${questionThree.number}\n\n${questionThree.subject}\n\n${questionThree.name}\n\n1 - ${questionThree.answers[0]}\n2 - ${questionThree.answers[1]}\n3 - ${questionThree.answers[2]}\n4 - ${questionThree.answers[3]}\n`)
    console.log(correctAnswer(questionThree.correctAnswer, questionThree.wrongAnswers));

    console.log(`${questionFour.number}\n\n${questionFour.subject}\n\n${questionFour.name}\n\n1 - ${questionFour.answers[0]}\n2 - ${questionFour.answers[1]}\n3 - ${questionFour.answers[2]}\n4 - ${questionFour.answers[3]}\n`)
    console.log(correctAnswer(questionFour.correctAnswer, questionFour.wrongAnswers));

    console.log(`${questionFive.number}\n\n${questionFive.subject}\n\n${questionFive.name}\n\n1 - ${questionFive.answers[0]}\n2 - ${questionFive.answers[1]}\n3 - ${questionFive.answers[2]}\n4 - ${questionFive.answers[3]}\n`)
    console.log(correctAnswer(questionFive.correctAnswer, questionFive.wrongAnswers));

    console.log(`\nFin du quiz.\nVous avez obtenu un score de ${score} points.\n`)   // Affichage du score final en fin de quiz
    while (endGame != "O" && endGame != "N") { // Boucle laissant à l'utilisateur le choix de recommencer ou non le quiz
        endGame = (prompt("Voulez-vous réessayer ? O ou N "))
        if (endGame == "N") { // Sortie des deux boucles et donc du quiz
            game = false
            break
        } else if (endGame == "O") {  // Réinitialisation des paramètres du quiz
            console.clear()
            score = 0
            endGame = ""
            break
        } else {
            console.log("Cette réponse n'est pas valide. Choisissez entre O ou N.") // Maintien dans la boucle de choix si entrée invalide
        }
    }
}

console.log("La partie est terminée.")


