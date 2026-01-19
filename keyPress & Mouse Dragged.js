/****************************************************************************************************************************************/
function keyPressed() {
	//____________________________________________________//
	//for farm game
	//toggle grid state in the farm game when the space bar is pressed
	if (currentScreen === 'farm') {
		if (key === ' ') {
			gridState = true;
		}
	}
	//marks the correct rectangle as guessed in the color guess game when space is pressed
	if (currentScreen === 'colorGuess') {
		if (key === ' ') {
			colorcheck[correctRect].col = true;
		}
	}
	
	//____________________________________________________//
	//for connectFive
	if(currentScreen === 'connectFive'){
		if (key === 's') {
		//transfer form home screen to game screen
		gameStarted = true;
		drawBoard();
	}
	//refresh the board and replay game
	if (key === ' ') {
		//indicates the game has started
		gameStarted = true;
		stoneColour = false;
		initializeStone();
		drawBoard();

		//make sure stone are first time been placed
		for (let i = 0; i < 361; i++) {
			arr[i] = true;
		}
	}
	displayTurn();
	}
}

/****************************************************************************************************************************************/
function keyReleased() {
	//____________________________________________________//
	//for farm game
	//disables the grid state in the farm game
	if (currentScreen === 'farm') {
		gridState = false;
	}

	if (currentScreen === 'colorGuess') {
		if (key === ' ') {
			colorcheck[correctRect].col = false;
		}
	}
}

/****************************************************************************************************************************************/
//to calculate distanced moved my mouseX and mouseY
function mouseDragged() {
	//only execute if the current screen is the farm game and grid dragging is allowed
	if (currentScreen === 'farm') {
		//check if the new position is within bounds to prevent dragging beyond the start
		if (legalXmove[0][0] + (mouseX - pmouseX) <= 0 && legalYmove[0] + (mouseY - pmouseY) <= 0 && gridState === true) { //set the limitation to not go beyond the initiallized number of value

			for (let i = 0; i < legalY.length; i++) {
				legalYmove[i] += (mouseY - pmouseY);
			}

			for (let i = 0; i < legalXmove[0].length; i++) {
				legalXmove[0][i] += (mouseX - pmouseX);
				legalXmove[1][i] += (mouseX - pmouseX);
			}
		}
	}
}