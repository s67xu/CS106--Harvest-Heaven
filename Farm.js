/****************************************************************************************************************************************/
//for Farm screen
/****************************************************************************************************************************************/
function updateTimers() {
	for (let i = 0; i < timer.length; i++) {
		if (timer[i].stage > 0) { // Check if the plant is growing

			if (timer[i].milsecond > 0) {
				timer[i].milsecond -= 1;
			}

			if (timer[i].second > 1 && timer[i].milsecond === 0) {
				timer[i].milsecond = 59; // Reset milliseconds to 59
				timer[i].second -= 1;
			}

			if (timer[i].second === 0) {
				// Update growth stage and reset timer or stop timer
				if (timer[i].stage === 1) {
					exp += 2;
					money += 3;
					timer[i].stage = 0;
				}

				if (timer[i].stage === 2) {
					exp += 3;
					money += 5;
					timer[i].stage = 0;
				}

				if (timer[i].stage === 3) {
					exp += 4;
					money += 8;
					timer[i].stage = 0;
				}

				if (timer[i].stage === 4) {
					exp += 5;
					money += 10;
					timer[i].stage = 0;
				}

				//timer[i].stage = 0; // Example: move to next growth stage
			}
			//initiallize back to 0
			if (timer[i].stage === 0) {
				timer[i].milsecond = 0;
			}
		}
	}
}

/****************************************************************************************************************************************/
function levelChange() {
	// Check if exp has crossed the threshold for the next level
	// and ensure the level is updated only if it hasn't been updated yet.

	if (exp >= 20 && level < 1) { // Update for level 1
		updateLevel(1, width / 4, height / 4);
	} else if (exp >= 40 && level < 2) { // Update for level 2
		updateLevel(2, width / 8, height / 8);
	} else if (exp >= 60 && level < 3) { // Update for level 3
		updateLevel(3, width / 16, height / 16);
	} else if (exp >= 80 && level < 4) { // Update for level 4 or max level
		updateLevel(4, width / 32, height / 32); // Adjust as necessary for max level
	}
}

/****************************************************************************************************************************************/
function updateLevel(newLevel, widthIncrease, heightIncrease) {
	level = newLevel; // Update the current level
	frameW += widthIncrease;
	frameH += heightIncrease;
	startX = width / 2 - frameW / 2;
	startY = height / 2 - frameH / 2;
	initializeStone();
	
	let bookRatio = book.width / book.height;
	let dialogueRatio = dialogue.width / dialogue.height;
	
	ruleInfoLeft.position(width / 2 - (bookRatio * frameH) / 2.2, startY + frameH / 20);
	ruleInfoLeft.style('width', (bookRatio * frameH) / 2.4 + 'px');
	ruleInfoLeft.style('height', frameH * 0.75 + 'px');
	
	ruleInfoRight.position(width / 2 + frameH / 35, startY + frameH / 20);
	ruleInfoRight.style('width', (bookRatio * frameH) / 2.4 + 'px');
	ruleInfoRight.style('height', frameH * 0.75 + 'px');
	
	farmInfo.position(startX + frameW / 1.9 - (dialogueRatio * frameH / 4) / 2, startY + frameH - frameH / 4.2);
	farmInfo.style('width', (dialogueRatio * frameH / 8) * 1.8 + 'px');
	farmInfo.style('height', (frameH / 6) + 'px');
}

/****************************************************************************************************************************************/
function drawIcon() {
	if (currentScreen === 'farm') {
		strokeWeight(frameH / 15);
		stroke(125, 163, 124);
		//current option...
		line(width / 2 - (frameW / 10), startY + (frameH / 9) * 0.6, width / 2 + (frameW / 10), startY + (frameH / 9) * 0.6);
		noStroke();
		fill(0);
		textSize(frameW / 50);
		textAlign(CENTER, CENTER);
		text(currentSelection, width / 2, startY + (frameH / 9) * 0.6);

		//weather and date
		strokeWeight(frameH / 15);
		stroke(125, 163, 124);
		line(startX + (frameW / 20) * 0.5, startY + (frameH / 9) * 0.8, startX + (frameW / 20) * 1.9 + frameH / 11, startY + (frameH / 9) * 0.8);
		//line(startX + (frameW / 20) * 0.5, startY + (frameH / 9) * 1.7, startX + (frameW / 20) * 1.9 + frameH / 11, startY + (frameH / 9) * 1.7);

		//money and exp
		strokeWeight(frameH / 15);
		stroke(125, 163, 124);
		line(startX + (frameW / 20) * 17, startY + (frameH / 9) * 0.8, startX + (frameW / 20) * 18.5 + frameH / 11, startY + (frameH / 9) * 0.8); //dollar
		line(startX + (frameW / 20) * 17, startY + (frameH / 9) * 1.7, startX + (frameW / 20) * 18.5 + frameH / 11, startY + (frameH / 9) * 1.7); //exp

		let dollarRatio = dollar.width / dollar.height;
		let starRatio = star.width / star.height;
		imageMode(CORNER);
		image(dollar, startX + (frameW / 20) * 17, startY + (frameH / 9) * 0.8 - (frameH / 20) / 2, frameH / 20, (frameH / 20) / dollarRatio);
		image(star, startX + (frameW / 20) * 17, startY + (frameH / 9) * 1.7 - (frameH / 20) / 2, frameH / 20, (frameH / 20) / starRatio);

		textAlign(LEFT, CENTER);
		noStroke();
		fill(0);
		textSize(frameW / 50);
		text(money, startX + (frameW / 20) * 17 + frameH / 10, startY + (frameH / 9) * 0.8); //display money amount
		text(exp, startX + (frameW / 20) * 17 + frameH / 10, startY + (frameH / 9) * 1.7); //display exp amount

		//for sickle
		if (sickleState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		rect(startX + (frameW / 20) * 0.4, startY + (frameH / 9) * 1.5, frameH / 9, frameH / 9, 10); //wheat
		
		//plant icon
		//to color wheat icon
		if (wheatState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		rectMode(CORNER);
		rect(startX + (frameW / 20) * 0.4, startY + (frameH / 9) * 3, frameH / 9, frameH / 9, 10); //wheat

		//to color corn icon
		if (cornState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		rectMode(CORNER);
		rect(startX + (frameW / 20) * 0.4, startY + (frameH / 9) * 4.5, frameH / 9, frameH / 9, 10); //corn

		//to color carrot icon
		if (carrotState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		rectMode(CORNER);
		rect(startX + (frameW / 20) * 0.4, startY + (frameH / 9) * 6, frameH / 9, frameH / 9, 10); //carrot

		//to color tomato icon
		if (tomatoState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		rectMode(CORNER);
		rect(startX + (frameW / 20) * 0.4, startY + (frameH / 9) * 7.5, frameH / 9, frameH / 9, 10); //tomato
		let sickleRatio = sickle.width/sickle.height;
		let wheatRatio = wheat.width / wheat.height;
		let cornRatio = corn.width / corn.height;
		let carrotRatio = carrot.width / carrot.height;
		let tomatoRatio = tomato.width / tomato.height;
		imageMode(CORNER);
		image(sickle, startX + (frameW / 20) * 0.4 + ((frameH / 9) - (frameH / 12)) / 2, startY + (frameH / 9) * 1.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 12, (frameH / 12) / sickleRatio)
		image(wheat, startX + (frameW / 20) * 0.4 + ((frameH / 9) - (frameH / 12)) / 2, startY + (frameH / 9) * 3 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 12, (frameH / 12) / wheatRatio);
		image(corn, startX + (frameW / 20) * 0.4 + ((frameH / 9) - (frameH / 12)) / 2, startY + (frameH / 9) * 4.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 12, (frameH / 12) / cornRatio);
		image(carrot, startX + (frameW / 20) * 0.4 + ((frameH / 9) - (frameH / 12)) / 2, startY + (frameH / 9) * 6 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 12, (frameH / 12) / carrotRatio);
		image(tomato, startX + (frameW / 20) * 0.4 + ((frameH / 9) - (frameH / 12)) / 2, startY + (frameH / 9) * 7.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 12, (frameH / 12) / tomatoRatio)

		//to color land icon
		if (landState === false) {
			noStroke();
			fill("rgb(250,250,203)");
		} else {
			noStroke();
			fill("rgb(166,166,132)")
		}
		//land icon
		rectMode(CORNER);
		rect(startX + (frameW / 20) * 18.5, startY + (frameH / 9) * 3, frameH / 9, frameH / 9, 10);
		let landRatio = land.width / land.height;
		imageMode(CORNER);
		image(land, startX + (frameW / 20) * 18.5 + (frameH / 180), startY + (frameH / 9) * 3 + (frameH / 40), (frameH / 10), (frameH / 10) / landRatio);

		noStroke();
		fill("rgb(250,250,203)");
	}

	//game icon
	//to color spellingBee icon
	if (spellingBeeState === false) {
		noStroke();
		fill("rgb(250,250,203)");
	} else {
		noStroke();
		fill("rgb(166,166,132)")
	}
	rectMode(CORNER);
	rect(startX + (frameW / 20) * 18.7, startY + (frameH / 9) * 4.5, frameH / 12, frameH / 12, 10); //spellingBee icon

	//to color connect five icon
	if (connectFiveState === false) {
		noStroke();
		fill("rgb(250,250,203)");
	} else {
		noStroke();
		fill("rgb(166,166,132)")
	}
	rectMode(CORNER);
	rect(startX + (frameW / 20) * 18.7, startY + (frameH / 9) * 5.5, frameH / 12, frameH / 12, 10); //connectFive icon

	//to color color guess icon
	if (colorGuessState === false) {
		noStroke();
		fill("rgb(250,250,203)");
	} else {
		noStroke();
		fill("rgb(166,166,132)")
	}
	rectMode(CORNER);
	rect(startX + (frameW / 20) * 18.7, startY + (frameH / 9) * 6.5, frameH / 12, frameH / 12, 10); //colorGuess icon
	let spellingBeeRatio = spellingBee.width / spellingBee.height;
	let connectFiveRatio = connectFive.width / connectFive.height;
	let colorGuessRatio = colorGuess.width / colorGuess.height;
	imageMode(CORNER);
	image(spellingBee, startX + (frameW / 20) * 18.7 + ((frameH / 12) - (frameH / 13.25)), startY + (frameH / 9) * 4.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 15, (frameH / 15) / spellingBeeRatio);
	image(connectFive, startX + (frameW / 20) * 18.7 + ((frameH / 12) - (frameH / 13.25)), startY + (frameH / 9) * 5.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 15, (frameH / 15) / connectFiveRatio);
	image(colorGuess, startX + (frameW / 20) * 18.7 + ((frameH / 12) - (frameH / 13.25)), startY + (frameH / 9) * 6.5 + ((frameH / 9) - (frameH / 12)) / 2, frameH / 15, (frameH / 15) / colorGuessRatio);


	if (ruleState === false) {
		noStroke();
		fill("rgb(250,250,203)");
	} else {
		noStroke();
		fill("rgb(166,166,132)")
	}
	//game rule icon
	rectMode(CORNER);
	rect(startX + (frameW / 20) * 18.5, startY + (frameH / 9) * 7.7, frameH / 9, frameH / 9, 10);
	let scrollRatio = scroll.width / scroll.height;
	imageMode(CORNER);
	image(scroll, startX + (frameW / 20) * 18.5 + ((frameH / 9) - (frameH / 13)) / 2, startY + (frameH / 9) * 7.7 + (frameH / 50), (frameH / 13), (frameH / 13) / scrollRatio);
}

/****************************************************************************************************************************************/
function drawGrid() {
	fill(0);
	strokeWeight(1);
	stroke(255);
	for (let i = 0; i < legalXmove[0].length; i++) {
		for (let j = 0; j < legalYmove.length; j++) {
			if (j % 2 === 0) {
				line(legalXmove[0][i], legalYmove[j], legalXmove[1][i], legalYmove[j] + spaceV);
			} else {
				line(legalXmove[1][i], legalYmove[j], legalXmove[0][i] + spaceH, legalYmove[j] + spaceV);
			}
		}

	}
	for (let i = 0; i < legalYmove.length; i++) {
		line(0, legalYmove[i], width, legalYmove[i]);
	}

	strokeWeight(10);
	for (let i = 0; i < legalYmove.length; i++) {
		for (let j = 0; j < legalXmove[0].length; j++) {
			if (i % 2 === 0) {
				point(legalXmove[0][j], legalYmove[i]);
			}
			if (i % 2 !== 0) {
				point(legalXmove[1][j], legalYmove[i]);
			}
		}
	}

	strokeWeight(1);
	noFill();
	for (let i = 0; i < legalYmove.length; i++) {
		for (let j = 0; j < legalXmove[0].length; j++) {
			if (i % 2 === 0) {
				//point(legalXmove[0][j] + spaceH/1.3, legalYmove[i] + spaceV/2);
				circle(legalXmove[0][j] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5, 100);
			}
			if (i % 2 !== 0) {
				//point(legalXmove[1][j] + spaceH/1.3, legalYmove[i] + spaceV/2);
				circle(legalXmove[1][j] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5, 100);
			}
		}
	}

	for (let i = 0; i < legalY.length; i++) {
		if (i % 2 === 0) {
			for (let x = 0; x < legalX[0].length; x++) {
				if (occupation[i * legalX[0].length + x] === true) {
					fill(255, 0, 0, 100);
					noStroke();
					beginShape();
					vertex(legalXmove[0][x], legalYmove[i]);
					vertex(legalXmove[0][x] + spaceH, legalYmove[i]);
					vertex(legalXmove[0][x] + spaceH * 1.5, legalYmove[i] + spaceV);
					vertex(legalXmove[0][x] + spaceH / 2, legalYmove[i] + spaceV);
					endShape(CLOSE);

					noStroke();
					fill(0);
					textSize(frameW / 50);
					textAlign(CENTER, CENTER);
					text(currentSelection, width / 2, startY + (frameH / 9) * 0.6);
					text(timer[i * legalX[0].length + x].second + '.' + timer[i * legalX[0].length + x].milsecond, legalXmove[0][x] + spaceH * 0.5, legalYmove[i] - spaceV / 28);
					//text('stage: ' + timer[i * legalX[0].length + x].stage, legalXmove[0][x], legalYmove[i] - 20);
				}
			}
		} else {
			for (let x = 0; x < legalX[1].length; x++) {
				if (occupation[i * legalX[1].length + x] === true) {
					fill(255, 0, 0, 100);
					noStroke();
					beginShape();
					vertex(legalXmove[1][x], legalYmove[i]);
					vertex(legalXmove[1][x] + spaceH, legalYmove[i]);
					vertex(legalXmove[1][x] + spaceH * 1.5, legalYmove[i] + spaceV);
					vertex(legalXmove[1][x] + spaceH / 2, legalYmove[i] + spaceV);
					endShape(CLOSE);

					noStroke();
					fill(0);
					textSize(frameW / 50);
					textAlign(CENTER, CENTER);
					text(currentSelection, width / 2, startY + (frameH / 9) * 0.6);
					text(timer[i * legalX[0].length + x].second + '.' + timer[i * legalX[0].length + x].milsecond, legalXmove[1][x] + spaceH * 0.5, legalYmove[i] - spaceV / 28);
				}
			}
		}
	}
}