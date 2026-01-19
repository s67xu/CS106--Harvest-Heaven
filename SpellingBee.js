/****************************************************************************************************************************************/
//for spellingBess screen
/****************************************************************************************************************************************/
// Create a single letter bubble at a given position in the
// sketch window, holding the given letter, and keeping track
// of whether this is the "central" letter in the puzzle.
// The function returns an object with those four fields.
function createBubble(x, y, letter, isCentral) {
	return {
		x: x,
		y: y,
		letter: letter,
		isCentral: isCentral
	}
}

/****************************************************************************************************************************************/
//function for drawing the 6 bubbles with the central one fill in yellow and else white
//added a hit test for a visual effect when mouse if moved on top of the button
function drawBubble(x, y, letter, isCentral) {
	if (dist(mouseX, mouseY, x, y) < radius && !isCentral) {
		fill("rgb(195,195,195)");
	} else if (dist(mouseX, mouseY, x, y) < radius && isCentral) {
		fill("rgb(212,212,82)");
	} else if (isCentral) {
		fill("rgb(255,255,0)");
	} else {
		fill(255);
	}
	ellipse(x, y, radius * 2, radius * 2);
	textSize(30);
	fill(0);
	textAlign(CENTER);
	text(letter.toUpperCase(), x, y);
}

/****************************************************************************************************************************************/
//function for the 'delete' button to clear the currently stored letter when pressed
function deleteButton() {
	guessWord = [];
	buttonSound.play();
}

/****************************************************************************************************************************************/
function refreshWord() {
	// Select a new puzzle word
	chosenWord = puzzleWords[int(random(puzzleWords.length))];

	// Clear the existing bubbles
	bubbles = [];

	// Re-create bubbles for the new chosen word
	for (let i = 0; i < 7; i++) {
		bubbles[i] = [createBubble(bubblePosition[i].x, bubblePosition[i].y, chosenWord[i], false)];
		if (i === 0) {
			// Make sure the first bubble is always marked as central
			bubbles[i] = [createBubble(bubblePosition[i].x, bubblePosition[i].y, chosenWord[i], true)];
			centerLetter = chosenWord[i];
		}
	}
}

/****************************************************************************************************************************************/
//function for the 'enter' button to check if the current guessed word is legal or not and clear it after checking
function checkLegal() {
	buttonSound.play();
	let guess = guessWord.join('');
	let wordFound = false;

	if (guess.length >= 4 && guessWord.includes(centerLetter)) {
		if (check[guess]) { //check if it's repeated, if yes then clear
			feedbackTime = 60;
			feedback = 'REPEAT';
			errorSound.play();
		} else { // Check against the word list
			for (let i = 0; i < lines.length; i++) {
				if (guess === lines[i]) { //check if it's included in the txt file imported
					wordFound = true;
					check[guess] = count; //store the correct word in the dictionary with it's order tracked by the variable "count"
					count++;
					if (guess.length === 4) { //add 1 score when it's only 4 letter
						score++;
						feedback = '✅';
						correctSound.play();
					} else if (guess.length > 4) { //add score based on the word length when it's greater than 4 letter
						score += guess.length;
						if (guess.length >= 7) { //add an extra 7 score when it's greater or equal than 7
							feedback = '!BRAVO!';
							correctSound.play();
						} else {
							feedback = '✅';
							correctSound.play();
						}
					}
					feedbackTime = 60;
				}
			}

			// the words that is not spelling correctly
			if (!wordFound) {
				feedbackTime = 60;
				feedback = '❌';
				errorSound.play();
			}
		}
	} else {
		//the words that are too short or don't contain the center letter
		feedbackTime = 60;
		feedback = '❌';
		errorSound.play();
	}

	//clear everything that's illegal
	guessWord = [];
}