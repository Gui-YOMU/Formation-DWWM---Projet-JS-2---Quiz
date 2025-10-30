const prompt = require('prompt-sync')()

// Programmation d'une fonction qui va proposer à l'utilisateur de répondre puis va analyser sa réponse pour retourner
// s'il s'agit d'une bonne réponse, d'une mauvaise réponse ou d'une entrée invalide.

function correctAnswer(correctAnswer, wrongAnswersArray) {
    let userAnswer = 0
    while (true) {
        userAnswer = prompt("Quelle est votre réponse ? ")
        if (userAnswer == correctAnswer) {
            score++ // Incrémentation du score en cas de bonne réponse
            return "\nBonne réponse, vous marquez 1 point.\n\nQuestion suivante :"
        } else if (userAnswer == wrongAnswersArray[0] || userAnswer == wrongAnswersArray[1] || userAnswer == wrongAnswersArray[2]) {
            return "\nMauvaise réponse, vous ne marquez pas de point.\n\nQuestion suivante :"
        } else {
            console.log("\nCette réponse n'est pas valide. Choisissez une réponse entre 1 et 4.")
        }
    }
}

let score = 0
let endGame = ""
let game = true

console.log("\nBienvenue dans le quiz des champions !!\n\nVous devrez répondre à 5 questions, pour lesquelles vous aurez le choix entre 4 propositions dont une seule est correcte.\n\nÀ chaque question, vous devrez entrer votre choix en tapant 1, 2, 3 ou 4.\n\nChaque bonne réponse vous rapportera 1 point.\n\nJ'espère que vous êtes prêts, parce que ça commence tout de suite !");

while (game) { // Boucle qui maintient le joueur en jeu tant que le quiz n'est pas fini
    console.log("\nLittérature : Qui a écrit 'Les Misérables' ?\n\n1 - Alphonse Daudet               2 - Victor Hugo\n3 - Guy de Maupassant             4 - Emile Zola\n")
    console.log(correctAnswer(2, [1, 3, 4])) // Appel de la fonction d'analyse de réponse après chaque question

    console.log("\nSports : Combien de fois la France a-t-elle remporté la Coupe du monde de football ?\n\n1 - 0 fois                        2 - 1 fois\n3 - 2 fois                        4 - 3 fois\n")
    console.log(correctAnswer(3, [1, 2, 4]))

    console.log("\nGastronomie : Quel plat savoyard est à base de pommes de terre et de reblochon ?\n\n1 - La choucroûte                 2 - La bouillabaisse\n3 - Le cassoulet                  4 - La tartiflette\n")
    console.log(correctAnswer(4, [1, 2, 3]))

    console.log("\nCulture générale : En France, quelle forme a le panneau routier 'STOP' ?\n\n1 - Un pentagone                  2 - Un hexagone\n3 - Un octogone                   4 - Un décagone\n")
    console.log(correctAnswer(3, [1, 2, 4]))

    console.log("\nArts : Qui a peint 'La Joconde' ?\n\n1 - Léonard de Vinci              2 - Pablo Picasso\n3 - Claude Monet                  4 - Salvador Dali\n")
    console.log(correctAnswer(1, [2, 3, 4]))

    console.log(`\nFin du quiz.\nVous avez obtenu un score de ${score} points.\n`) // Affichage du score final en fin de quiz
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


