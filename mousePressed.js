function mousePressed() {
	//____________________________________________________//
	//for farm game
	if (currentScreen === 'farm') {
		levelChange();
		//for timer logic
		if (landState === false) {
			for (let i = 0; i < legalY.length; i++) {
				if (i % 2 === 0) {
					for (let x = 0; x < legalX[0].length; x++) {
						if (timer[(i * legalX[0].length) + x].second === (1 || 2 || 3 || 4) && occupation[i * legalX[0].length + x] === true && sickleState === true && dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							timer[(i * legalX[0].length) + x].second = 0;
						}
						if (wheatState === true && money >= 2 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 2;
							timer[i * legalX[0].length + x].stage = 1;
							timer[i * legalX[0].length + x].second = 3;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (cornState === true && money >= 3 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 3;
							timer[i * legalX[0].length + x].stage = 2;
							timer[i * legalX[0].length + x].second = 6;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (carrotState === true && money >= 4 && occupation[i * legalX[0].length + x] === true && dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 4;
							timer[i * legalX[0].length + x].stage = 3;
							timer[i * legalX[0].length + x].second = 9;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (tomatoState === true && money >= 5 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 5;
							timer[i * legalX[0].length + x].stage = 4;
							timer[i * legalX[0].length + x].second = 12;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
					}
				} else {
					for (let x = 0; x < legalX[1].length; x++) {
						if (timer[(i * legalX[0].length) + x].second === (1 || 2 || 3 || 4) && occupation[i * legalX[0].length + x] === true && sickleState === true && dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							timer[(i * legalX[0].length) + x].second = 0;
						}
						if (wheatState === true && money >= 2 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 2;
							timer[i * legalX[0].length + x].stage = 1;
							timer[i * legalX[0].length + x].second = 3;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (cornState === true && money >= 3 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 3;
							timer[i * legalX[0].length + x].stage = 2;
							timer[i * legalX[0].length + x].second = 6;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (carrotState === true && money >= 4 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 4;
							timer[i * legalX[0].length + x].stage = 3;
							timer[i * legalX[0].length + x].second = 9;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
						if (tomatoState === true && money >= 5 && occupation[i * legalX[0].length + x] === true && timer[(i * legalX[0].length) + x].stage === 0 && dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							money -= 5;
							timer[i * legalX[0].length + x].stage = 4;
							timer[i * legalX[0].length + x].second = 12;
							timer[i * legalX[0].length + x].milsecond = 59;
						}
					}
				}
			}
		}

		//for land icon
		if (mouseX > startX + (frameW / 20) * 18.5 && mouseX < startX + (frameW / 20) * 18.5 + frameH / 9 && mouseY > startY + (frameH / 10) * 3 && mouseY < startY + (frameH / 10) * 3 + frameH / 9) {
			landState = !landState;
			sickleState = false;
			wheatState = false;
			cornState = false;
			carrotState = false;
			tomatoState = false;
			ruleState = false;
			if (landState === true) {
				currentSelection = 'land';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}

		//for sickle icon
		if (mouseX > startX + (frameW / 20) * 0.4 && mouseX < startX + (frameW / 20) * 0.4 + frameH / 9 && mouseY > startY + (frameH / 9) * 1.5 && mouseY < startY + (frameH / 9) * 1.5 + frameH / 9) {
			sickleState = !sickleState;
			wheatState = false;
			landState = false;
			cornState = false;
			carrotState = false;
			tomatoState = false;
			ruleState = false;
			if (sickleState === true) {
				currentSelection = 'sickle';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}

		//for wheat icon
		if (mouseX > startX + (frameW / 20) * 0.4 && mouseX < startX + (frameW / 20) * 0.4 + frameH / 9 && mouseY > startY + (frameH / 9) * 3 && mouseY < startY + (frameH / 9) * 3 + frameH / 9) {
			wheatState = !wheatState;
			sickleState = false;
			landState = false;
			cornState = false;
			carrotState = false;
			tomatoState = false;
			ruleState = false;
			if (wheatState === true) {
				currentSelection = 'wheat';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}
		//for corn icon
		if (mouseX > startX + (frameW / 20) * 0.4 && mouseX < startX + (frameW / 20) * 0.4 + frameH / 9 && mouseY > startY + (frameH / 9) * 4.5 && mouseY < startY + (frameH / 9) * 4.5 + frameH / 9) {
			cornState = !cornState;
			landState = false
			sickleState = false;
			wheatState = false;
			carrotState = false;
			tomatoState = false;
			ruleState = false;
			if (cornState === true) {
				currentSelection = 'corn';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}
		//for carrot icon
		if (mouseX > startX + (frameW / 20) * 0.4 && mouseX < startX + (frameW / 20) * 0.4 + frameH / 9 && mouseY > startY + (frameH / 9) * 6 && mouseY < startY + (frameH / 9) * 6 + frameH / 9) {
			carrotState = !carrotState;
			landState = false
			sickleState = false;
			wheatState = false;
			cornState = false;
			tomatoState = false;
			ruleState = false;
			if (carrotState === true) {
				currentSelection = 'carrot';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}

		//for tomato icon
		if (mouseX > startX + (frameW / 20) * 0.4 && mouseX < startX + (frameW / 20) * 0.4 + frameH / 9 && mouseY > startY + (frameH / 9) * 7.5 && mouseY < startY + (frameH / 9) * 7.5 + frameH / 9) {
			tomatoState = !tomatoState;
			landState = false
			sickleState = false;
			wheatState = false;
			cornState = false;
			carrotState = false;
			ruleState = false;
			if (tomatoState === true) {
				currentSelection = 'tomato';
			} else {
				currentSelection = 'current selection...';
			}
			return;
		}

		if (landState === true && money >= 20) {
			for (let i = 0; i < legalY.length; i++) {
				if (i % 2 === 0) {
					for (let x = 0; x < legalX[0].length; x++) {
						if (dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							occupation[i * legalX[0].length + x] = true;
							money -= 20;
						}
					}
				} else {
					for (let x = 0; x < legalX[1].length; x++) {
						if (dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							occupation[i * legalX[1].length + x] = true;
							money -= 20;
						}
					}
				}
			}
		}
	}

	//____________________________________________________//
	//for game icons
	//for spellingBee icon
	if (mouseX > startX + (frameW / 20) * 18.7 && mouseX < startX + (frameW / 20) * 18.7 + frameH / 12 && mouseY > startY + (frameH / 9) * 4.5 && mouseY < startY + (frameH / 9) * 4.5 + frameH / 12) {
		//currentScreen = 'spellingBee';
		spellingBeeState = !spellingBeeState;
		landState = false
		sickleState = false;
		wheatState = false;
		cornState = false;
		carrotState = false;
		tomatoState = false;
		colorGuessState = false;
		connectFiveState = false;
		ruleState = false;
		if (spellingBeeState === false) {
			currentScreen = 'farm';
			money += score;
			score = 0;
			check = {};
			count = 1;
			refreshWord();
			buttonD.hide();
			buttonE.hide();
			buttonR.hide();
		} else {
			currentScreen = 'spellingBee';
			buttonD.show();
			buttonE.show();
			buttonR.show();
		}
		if (spellingBeeState === true) {
			currentSelection = 'Spelling Bee';
		} else {
			currentSelection = 'current selection...';
		}
		return;
	}
	if (currentScreen === 'spellingBee') {
		for (let idx = 0; idx < bubbles.length; ++idx) {
			const bub = bubbles[idx];
			if (dist(mouseX, mouseY, bub[0].x, bub[0].y) < radius) {
				buttonSound.play();
				guessWord.push(bub[0].letter);
			}
			// Do a hit test against the information in bub, and if
			// this letter bubble was clicked, add the letter to 
			// the user's guess.

			// Note that we don't need to hit test bubbles in the 
			// reverse order that we drew them, because we know
			// they're not going to overlap.
		}
	}

	//____________________________________________________//
	//for game connectFive
	//check if the mouse clicks within a specific rectangle area
	if (mouseX > startX + (frameW / 20) * 18.7 && mouseX < startX + (frameW / 20) * 18.7 + frameH / 12 && mouseY > startY + (frameH / 9) * 5.5 && mouseY < startY + (frameH / 9) * 5.5 + frameH / 12) {
		connectFiveState = !connectFiveState;
		startScreen();
		landState = false
		sickleState = false;
		wheatState = false;
		cornState = false;
		carrotState = false;
		tomatoState = false;
		spellingBeeState = false;
		colorGuessState = false;
		ruleState = false;
		buttonD.hide();
		buttonE.hide();
		buttonR.hide();
		if (connectFiveState === false) {
			currentScreen = 'farm';
		} else {
			currentScreen = 'connectFive';
		}
		if (connectFiveState === true) {
			currentSelection = 'Connect Five';
		} else {
			currentSelection = 'current selection...';
		}
		return;
	}

	if (currentScreen === 'connectFive') {
		if (gameStarted === true) {
			redraw();
			//draw stone when mouse is close to the intersection
			for (let a = 0; a < 19; a++) {
				for (let b = 0; b < 19; b++) {
					if (circleHit(mouseX, mouseY, pX[a], pY[b], 14) && arr[a * 19 + b] === true) {
						//play sound when placing stones
						place.play();
						//check which colour is placing
						let currentColor;
						if (stoneColour) {
							currentColor = "pink";
						} else {
							currentColor = "skyblue";
						}
						//draw stones
						fill(currentColor);
						noStroke();
						circle(pX[a], pY[b], (frameH - frameH / 10) / 20);
						//store the colour placed
						arr[a * 19 + b] = currentColor;
						stoneColour = !stoneColour;
						//check for winner for stones placed
						if (checkWin(a, b, currentColor)) {
							displayWin(currentColor);
							money += 10;
							//stop game when win
							gameStarted = false;
						}
					}
				}
			}
		}
		displayTurn();
	}

	//____________________________________________________//
	//for game color guess
	if (mouseX > startX + (frameW / 20) * 18.7 && mouseX < startX + (frameW / 20) * 18.7 + frameH / 12 && mouseY > startY + (frameH / 9) * 6.5 && mouseY < startY + (frameH / 9) * 6.5 + frameH / 12) {
		colorGuessState = !colorGuessState;
		landState = false
		sickleState = false;
		wheatState = false;
		cornState = false;
		carrotState = false;
		tomatoState = false;
		spellingBeeState = false;
		connectFiveState = false;
		ruleState = false;
		buttonD.hide();
		buttonE.hide();
		buttonR.hide();
		if (colorGuessState === false) {
			currentScreen = 'farm';
			money += correctScore;
			initiallize();
			correctScore = 0;
			totalScore = 0;
		} else {
			currentScreen = 'colorGuess';
		}
		if (colorGuessState === true) {
			currentSelection = 'Color Guess';
		} else {
			currentSelection = 'current selection...';
		}
		return;
	}

	if (currentScreen === 'colorGuess') {
		//when mouse is pressed within the rectangles and the rectangle is the correct answer
		for (let i = 0; i < position.length; i++) {
			if (mouseX > position[i].x - rectWidth / 2 &&
				mouseX < position[i].x + rectWidth / 2 &&
				mouseY > position[i].y - rectHeight / 2 &&
				mouseY < position[i].y + rectHeight / 2 &&
				colorcheck[i].ans === true) {
				screenSecond = 60;
				correctScore++;
				totalScore++;
				initiallize();
			}
			//when mouse is pressed within the rectangles but the rectangle is not the correct answer
			else if (mouseX > position[i].x - rectWidth / 2 &&
				mouseX < position[i].x + rectWidth / 2 &&
				mouseY > position[i].y - rectHeight / 2 &&
				mouseY < position[i].y + rectHeight / 2 &&
				colorcheck[i].ans === false) {
				screenSecond = 60;
				totalScore++;
				initiallize();
			}
		}
	}

	//____________________________________________________//
	//for rule icon
	//startX + (frameW / 20) * 18.5, startY + (frameH / 9) * 7.7, frameH / 9
	if (mouseX > startX + (frameW / 20) * 18.5 && mouseX < startX + (frameW / 20) * 18.5 + frameH / 9 && mouseY > startY + (frameH / 9) * 7.7 && mouseY < startY + (frameH / 9) * 7.7 + frameH / 9) {
		ruleState = !ruleState;
		currentScreen = 'farm';
		landState = false
		sickleState = false;
		wheatState = false;
		cornState = false;
		carrotState = false;
		tomatoState = false;
		spellingBeeState = false;
		connectFiveState = false;
		colorGuessState = false;
		buttonD.hide();
		buttonE.hide();
		buttonR.hide();
		if (ruleState === true) {
			currentSelection = 'rule';
		} else {
			currentSelection = 'current selection...';
		}
		return;
	}

	let bookRatio = book.width / book.height;
	if (ruleState === true) { //currentPage
		if (currentPage > 1 && dist(mouseX, mouseY, width / 2 - (bookRatio * frameH) / 2 + frameW / 20, startY + frameH - frameW / 15) < frameH / 20) {
			currentPage--;
		} else if (currentPage < 3 && dist(mouseX, mouseY, width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15) < frameH / 20) {
			currentPage++;
		}

		if (currentPage === 1 && dist(mouseX, mouseY, width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15) < frameH / 20) {
			currentPage++;
		}
	}
}