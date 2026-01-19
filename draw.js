function draw() {
	//____________________________________________________//
	//check which screen is currently active
	if (currentScreen === 'farm') {
		background("rgb(128,193,128)");
		//draw grid by pressing space bar
		if (gridState === true) {
			drawGrid()
		}
		
		//if the gridState is true, draw the grid
		if (landState === true) {
			for (let i = 0; i < legalY.length; i++) {
				if (i % 2 === 0) {
					for (let x = 0; x < legalX[0].length; x++) {
						//highlight if mouse is close to a grid point
						if (dist(mouseX, mouseY, legalXmove[0][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							fill(255, 100);
							noStroke();
							beginShape();
							vertex(legalXmove[0][x], legalYmove[i]);
							vertex(legalXmove[0][x] + spaceH, legalYmove[i]);
							vertex(legalXmove[0][x] + spaceH * 1.5, legalYmove[i] + spaceV);
							vertex(legalXmove[0][x] + spaceH / 2, legalYmove[i] + spaceV);
							endShape(CLOSE);
						}
					}
				} else {
					for (let x = 0; x < legalX[1].length; x++) {
						if (dist(mouseX, mouseY, legalXmove[1][x] + spaceH / 1.5, legalYmove[i] + spaceV / 2.5) < 50) {
							fill(255, 100);
							noStroke();
							beginShape();
							vertex(legalXmove[1][x], legalYmove[i]);
							vertex(legalXmove[1][x] + spaceH, legalYmove[i]);
							vertex(legalXmove[1][x] + spaceH * 1.5, legalYmove[i] + spaceV);
							vertex(legalXmove[1][x] + spaceH / 2, legalYmove[i] + spaceV);
							endShape(CLOSE);
						}
					}
				}
			}
		}

		//for drawing the land
		for (let i = 0; i < legalY.length; i++) {
			if (i % 2 === 0) {
				for (let x = 0; x < legalX[0].length; x++) {
					if (occupation[i * legalX[0].length + x] === true) {
						imageMode(CORNER);
						image(land, legalXmove[0][x], legalYmove[i], land.width / 6, land.height / 6);
					}
				}
			} else {
				for (let x = 0; x < legalX[1].length; x++) {
					if (occupation[i * legalX[1].length + x] === true) {
						imageMode(CORNER);
						image(land, legalXmove[1][x], legalYmove[i], land.width / 6, land.height / 6);
					}
				}
			}
		}

		//for drawing the plant
		for (let i = 0; i < legalY.length; i++) {
			if (i % 2 === 0) {
				for (let x = 0; x < legalX[0].length; x++) {
					if (timer[i * legalX[0].length + x].stage > 0) {
						//image(land, legalXmove[0][x], legalYmove[i], land.width / 6, land.height / 6);
						//for drawing the wheat
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 3) {
							imageMode(CENTER);
							image(seed, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 2) {
							imageMode(CENTER);
							image(leaf, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(wheatGrow, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(wheatGrow, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the corn
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second >= 3) {
							imageMode(CENTER);
							image(seed, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second < 3 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(cornGrow, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(cornGrow, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the carrot
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second >= 5) {
							imageMode(CENTER);
							image(seed, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second < 5 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(carrotGrow, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(carrotGrow, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the tomato
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second >= 6) {
							imageMode(CENTER);
							image(seed, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second < 6 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[0][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[0][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(tomatoGrow, legalXmove[0][x] + spaceH * 0.6, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(tomatoGrow, legalXmove[0][x] + spaceH, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
					}
				}
			} else {
				for (let x = 0; x < legalX[1].length; x++) {
					if (timer[i * legalX[0].length + x].stage > 0) {
						//for drawing the wheat
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 3) {
							imageMode(CENTER);
							image(seed, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 2) {
							imageMode(CENTER);
							image(leaf, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 1 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(wheatGrow, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(wheatGrow, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the corn
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second >= 3) {
							imageMode(CENTER);
							image(seed, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second < 3 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 2 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(cornGrow, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(cornGrow, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the carrot
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second >= 5) {
							imageMode(CENTER);
							image(seed, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second < 5 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 3 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(carrotGrow, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(carrotGrow, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						//for drawing the tomato
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second >= 6) {
							imageMode(CENTER);
							image(seed, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 12, wheatGrow.height / 12);
							image(seed, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 12, wheatGrow.height / 12);
						}
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second < 6 && timer[i * legalX[0].length + x].second > 1) {
							imageMode(CENTER);
							image(leaf, legalXmove[1][x] + spaceH * 0.7, legalYmove[i] + spaceV / 5, wheatGrow.width / 6, wheatGrow.height / 6);
							image(leaf, legalXmove[1][x] + spaceH * 0.9, legalYmove[i] + spaceV / 2, wheatGrow.width / 6, wheatGrow.height / 6);
						}
						if (timer[i * legalX[0].length + x].stage === 4 && timer[i * legalX[0].length + x].second === 1) {
							imageMode(CENTER);
							image(tomatoGrow, legalXmove[1][x] + spaceH * 0.6, legalYmove[i] + spaceV / 12, wheatGrow.width / 6, wheatGrow.height / 6);
							image(tomatoGrow, legalXmove[1][x] + spaceH, legalYmove[i] + spaceV / 2.5, wheatGrow.width / 6, wheatGrow.height / 6);
						}
					}
				}
			}
		}
		updateTimers();
		let dialogueRatio = dialogue.width / dialogue.height
		imageMode(CORNER);
		image(dialogue, startX + frameW / 2 - (dialogueRatio * frameH / 4) / 2, startY + frameH - frameH / 4, dialogueRatio * frameH / 4, frameH / 4);

	}

	//____________________________________________________//
	//for spellingBee game
	if (currentScreen === 'spellingBee') {
		background(200);
		strokeWeight(1);
		//draw the 6 bubbles 
		for (let idx = 0; idx < bubbles.length; ++idx) {
			const bub = bubbles[idx];
			// Draw a letter bubble based on the values bub.x, bub.y,
			// bub.letter, and bub.isCentral.
			drawBubble(bub[0].x, bub[0].y, bub[0].letter, bub[0].isCentral);
		}

		//display the letter being pressed and the score
		textSize(30);
		for (let i = 0; i < guessWord.length; i++) {
			if (guessWord[i] === centerLetter) { //when central letter was being pressed fill yellow
				fill("yellow");
			} else {
				fill("black");
			}
			textAlign(CENTER);
			text(guessWord[i].toUpperCase(), startX + frameW / 2 - (guessWord.length / 2) * 25 + i * 30, startY + frameH / 2 - (radius * 2 + 10) - radius * 1.5);
		}
		fill("black");
		textAlign(CENTER);
		text("Score: " + score, startX + frameW / 2, startY + frameH / 2 - (radius * 2 + 10) - radius * 3);

		//to display the correctly guessed words list beside
		let y = 50;
		for (let key in check) {
			textAlign(LEFT);
			fill("black");
			text(check[key] + '. ' + key, startX + frameW / 10, startY + y); //startX + frameW / 10
			y += 40;
		}

		//to keep the feed back on screen for a few second without being covered by the background every time draw function runs
		if (feedbackTime > 0) {
			textSize(60);
			fill("red");
			textAlign(CENTER);
			text(feedback, startX + frameW / 2, startY + frameH / 5);
			feedbackTime--;
		}
	}

	//____________________________________________________//
	//for colorGuess
	if (currentScreen === 'colorGuess') {
		background(200);

		//draw the big rectangle for displaying the correct color
		fill(table.get(chosenColorRow, "hex"));
		strokeWeight(1);
		rectMode(CENTER);
		rect(startX + frameW / 2, startY + frameH / 3.5, frameW / 10 * 7, frameH / 4 * 1.7);

		//draw the 5 option rectangle & text
		for (let i = 0; i < colorcheck.length; i++) {
			if (colorcheck[i].ans === true && colorcheck[i].col === true) {
				fill("yellow");
			} else {
				if (mouseX > position[i].x - rectWidth / 2 &&
					mouseX < position[i].x + rectWidth / 2 &&
					mouseY > position[i].y - rectHeight / 2 &&
					mouseY < position[i].y + rectHeight / 2) {
					fill("rgb(188,188,188)");
				} else {
					fill(255);
				}
			}
			strokeWeight(1);
			rectMode(CENTER);
			rect(position[i].x, position[i].y, rectWidth, rectHeight);
		}
		textAlign(CENTER, CENTER);
		//draw the 5 color name
		for (let i = 0; i < colorcheck.length; i++) {
			fill(0);
			textSize(20);
			strokeWeight(1);
			text(colorcheck[i].name, position[i].x, position[i].y);
		}

		//display the score
		textAlign(CENTER, CENTER);
		strokeWeight(1);
		text('score: ' + correctScore + '/' + totalScore, startX + frameW / 2, startY + 20);

		//display the timer
		textAlign(LEFT, CENTER);
		strokeWeight(1);
		text('Timer: ' + screenTime + ':' + screenSecond, startX + 50, startY + 20);

		//logic for the timer count down
		if (screenSecond > 0) {
			screenSecond--;
		} else {
			screenSecond = 60;
			screenTime--;
		}
		if (screenTime === 0) {
			totalScore++;
			initiallize();
		}
	}
	
	//call function to draw an icon on the screen
	drawIcon();
	
	//update farm information based on current screen and selection
	if (currentScreen === 'farm' && currentSelection === 'current selection...') {
		let farmIntro = rule.information.begin;
		let dialogueRatio = dialogue.width / dialogue.height;
		farmInfo.html(farmIntro);
		farmInfo.show();
	} else if (currentSelection === 'sickle') {
		let sickleInfo = rule.information.sickle.title + '<br>' + rule.information.sickle.instruction;
		farmInfo.html(sickleInfo);
		farmInfo.show();
	} else if (currentSelection === 'land') {
		let landInfo = rule.information.land.title + '<br>' + rule.information.land.instruction + '<br>' + '💵 price: $' + rule.information.land.price;
		farmInfo.html(landInfo);
		farmInfo.show();
	} else if (currentSelection === 'wheat') {
		let wheatInfo = rule.information.wheat.title + '<br>' + rule.information.wheat.instruction + '<br>' + '💵 price: $' + rule.information.wheat.price + '<br>' + '💰 earn: $' + rule.information.wheat.earn + '<br>' + '⏳ time: ' + rule.information.wheat.time + ' seconds';
		farmInfo.html(wheatInfo);
		farmInfo.show();
	} else if (currentSelection === 'corn') {
		let cornInfo = rule.information.corn.title + '<br>' + rule.information.corn.instruction + '<br>' + '💵 price: $' + rule.information.corn.price + '<br>' + '💰 earn: $' + rule.information.corn.earn + '<br>' + '⏳ time: ' + rule.information.corn.time + ' seconds';
		farmInfo.html(cornInfo);
		farmInfo.show();
	} else if (currentSelection === 'carrot') {
		let carrotInfo = rule.information.carrot.title + '<br>' + rule.information.carrot.instruction + '<br>' + '💵 price: $' + rule.information.carrot.price + '<br>' + '💰 earn: $' + rule.information.carrot.earn + '<br>' + '⏳ time: ' + rule.information.carrot.time + ' seconds';
		farmInfo.html(carrotInfo);
		farmInfo.show();
	} else if (currentSelection === 'tomato') {
		let tomatoInfo = rule.information.tomato.title + '<br>' + rule.information.tomato.instruction + '<br>' + '💵 price: $' + rule.information.tomato.price + '<br>' + '💰 earn: $' + rule.information.tomato.earn + '<br>' + '⏳ time: ' + rule.information.tomato.time + ' seconds';
		farmInfo.html(tomatoInfo);
		farmInfo.show();
	} else {
		farmInfo.hide();
	}

	if (currentSelection === 'rule' && ruleState === true && currentPage === 1) {
		let page1 = 'Instruction<br><br>';
		for (let i = 0; i < rule.introduction.page1.list.length; i++) {
			page1 += rule.introduction.page1.list[i] + '<br>'
		}
		let page2 = rule.introduction.page2.title + '<br>' + '<br>';
		for(let i = 0; i < rule.introduction.page2.instruction.length; i++){
			page2 += rule.introduction.page2.instruction[i] + '<br>'
		}
		ruleInfoLeft.html(page1);
		ruleInfoRight.html(page2);
		ruleInfoLeft.show();
		ruleInfoRight.show();
	} else if(currentSelection === 'rule' && ruleState === true && currentPage === 2) {
		let page3 = rule.introduction.page3.title + '<br>' + '<br>';
		for (let i = 0; i < rule.introduction.page3.instruction.length; i++) {
			page3 += rule.introduction.page3.instruction[i] + '<br>'
		}
		let page4 = rule.introduction.page4.title + '<br>' + '<br>';
		for (let i = 0; i < rule.introduction.page4.instruction.length; i++) {
			page4 += rule.introduction.page4.instruction[i] + '<br>'
		}
		ruleInfoLeft.html(page3);
		ruleInfoRight.html(page4);
		ruleInfoLeft.show();
		ruleInfoRight.show();
	}  else if(currentSelection === 'rule' && ruleState === true && currentPage === 3) {
		ruleInfoLeft.html('Go ahead and try your own!!! <br> Have Fun!!!');
		ruleInfoRight.html('');
	} else {
		ruleInfoLeft.hide();
		ruleInfoRight.hide();
	}

	if (sickleState === true) {
		let sickleRatio = sickle.width / sickle.height;
		imageMode(CENTER);
		image(sickle, mouseX, mouseY, frameH / 6, (frameH / 6) / sickleRatio);
	}

	if (wheatState === true) {
		let wheatRatio = wheat.width / wheat.height;
		imageMode(CENTER);
		image(wheat, mouseX, mouseY, frameH / 9, (frameH / 9) / wheatRatio);
	}

	if (cornState === true) {
		let cornRatio = corn.width / corn.height;
		imageMode(CENTER);
		image(corn, mouseX, mouseY, frameH / 9, (frameH / 9) / cornRatio);
	}

	if (carrotState === true) {
		let carrotRatio = carrot.width / corn.height;
		imageMode(CENTER);
		image(carrot, mouseX, mouseY, frameH / 9, (frameH / 9) / carrotRatio);
	}

	if (tomatoState === true) {
		let tomatoRatio = tomato.width / tomato.height;
		imageMode(CENTER);
		image(tomato, mouseX, mouseY, frameH / 9, (frameH / 9) / tomatoRatio);
	}

	if (ruleState === true) {
		let bookRatio = book.width / book.height;
		imageMode(CORNER);
		image(book, width / 2 - (bookRatio * frameH) / 2, startY, bookRatio * frameH, frameH);
		if (currentPage === 1) {
			noStroke();
   		textAlign(CENTER, CENTER);
   		circle(width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15, frameH / 10);
   		textSize(frameH/15);
   text('🔜', width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15);
		} else {
			noStroke();
   		textAlign(CENTER, CENTER);
   		textSize(frameH/15);

   		circle(width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15, frameH / 10);
   		text('🔜', width / 2 + (bookRatio * frameH) / 2 - frameW / 20, startY + frameH - frameW / 15);
   
   		circle(width / 2 - (bookRatio * frameH) / 2 + frameW / 20, startY + frameH - frameW / 15, frameH / 10);
   		text('🔙', width / 2 - (bookRatio * frameH) / 2 + frameW / 20, startY + frameH - frameW / 15);
		}
	}

	gameFrame();
}