function setup() {
	//create canva to access the full window screen
	createCanvas(windowWidth, windowHeight);
	//set background to black
	background(0);

	//____________________________________________________//
	//for farm game
	numCol = 15;
	numRow = height / (width / numCol);
	spaceH = width / numCol;
	spaceV = height / numRow;
	frameW = width / 2;
	frameH = height / 2;
	startX = width / 2 - frameW / 2;
	startY = height / 2 - frameH / 2;

	//set up the first and second type of possible legal x position
	//set up all the possible legal y position
	let tempArr1 = [];
	let tempArr2 = [];
	for (let i = 0; i < 100; i++) {
		tempArr1[i] = spaceH * i;
		tempArr2[i] = spaceH * i + spaceH / 2;
		//print(tempArr1);
		legalX[0] = tempArr1;
		legalX[1] = tempArr2;
		legalXmove[0][i] = (spaceH * i);
		legalXmove[1][i] = (spaceH * i + spaceH / 2);
		legalYmove.push(spaceV * i);
		legalY.push(spaceV * i);
	}
	for (let i = 0; i < legalY.length * legalX[0].length; i++) {
		occupation[i] = false;
		timer[i] = {
			stage: 0,
			second: 0,
			milsecond: 0
		}
	}

	farmInfo = createP('');
	let farmIntro = rule.information.begin;
	let dialogueRatio = dialogue.width / dialogue.height;
	farmInfo = createP(farmIntro); // Initialize with 'farmIntro' text
	farmInfo.style('overflow', 'auto');
	farmInfo.style('width', (dialogueRatio * frameH / 8) * 1.8 + 'px');
	farmInfo.style('height', (frameH / 6) + 'px');
	farmInfo.style('word-wrap', 'break-word'); // Ensure text wraps within the element
	farmInfo.style('display', 'block'); 
	// Position it 
	farmInfo.position(startX + frameW / 1.9 - (dialogueRatio * frameH / 4) / 2, startY + frameH - frameH / 4.2);

	// Initially show or hide based on the game's starting state
	if (currentScreen === 'farm' && currentSelection === 'current selection...') {
		farmInfo.show();
	} else {
		farmInfo.hide();
	}
	
	//initialize a variable 'page1' with the heading 'Instruction' and two line breaks for formatting
	let page1 = 'Instruction<br><br>';
	for (let i = 0; i < rule.introduction.page1.list.length; i++) {
		//for each item in the list, append it to the 'page1' string followed by a line break for separation
		page1 += rule.introduction.page1.list[i] + '<br>'
	}
	let bookRatio = book.width / book.height;
	ruleInfoLeft = createP(page1);
	ruleInfoLeft.style('overflow', 'auto');
	ruleInfoLeft.style('width', (bookRatio * frameH) / 2.4 + 'px');
	ruleInfoLeft.style('height', frameH * 0.75 + 'px');
	ruleInfoLeft.style('word-wrap', 'break-word'); // Ensure text wraps within the element
	ruleInfoLeft.style('display', 'block');
	ruleInfoLeft.position(width / 2 - (bookRatio * frameH) / 2.2, startY + frameH / 20);
	
	//same logic for page two
	let page2 = rule.introduction.page2.title + '<br>';
	for (let i = 0; i < rule.introduction.page2.instruction.length; i++) {
		page2 += rule.introduction.page2.instruction[i] + '<br>'
	}
	ruleInfoRight = createP(page2);
	ruleInfoRight.style('overflow', 'auto');
	ruleInfoRight.style('width', (bookRatio * frameH) / 2.4 + 'px');
	ruleInfoRight.style('height', frameH * 0.75 + 'px');
	ruleInfoRight.style('word-wrap', 'break-word'); // Ensure text wraps within the element
	ruleInfoRight.style('display', 'block');
	ruleInfoRight.position(width / 2 + frameH / 35, startY + frameH / 20);
	// Initially show or hide based on the game's starting state
	if (currentScreen === 'farm' && currentSelection === 'rule') {
		ruleInfoLeft.show();
		ruleInfoRight.show();
	} else {
		ruleInfoLeft.hide();
		ruleInfoRight.hide();
	}

	//____________________________________________________//
	//for spellingBee screen
	//to store 6 position as objects in the bubblePosistion array
	bubblePosition = [{
			x: startX + frameW / 2,
			y: startY + frameH / 2
		},
		{
			x: startX + frameW / 2,
			y: startY + frameH / 2 - (radius * 2 + 10)
		},
		{
			x: startX + frameW / 2,
			y: startY + frameH / 2 + (radius * 2 + 10)
		},
		{
			x: startX + frameW / 2 - (radius * 2 + 10),
			y: startY + frameH / 2 - (radius * 2 + 10) / 2
		},
		{
			x: startX + frameW / 2 - (radius * 2 + 10),
			y: startY + frameH / 2 + (radius * 2 + 10) / 2
		},
		{
			x: startX + frameW / 2 + (radius * 2 + 10),
			y: startY + frameH / 2 - (radius * 2 + 10) / 2
		},
		{
			x: startX + frameW / 2 + (radius * 2 + 10),
			y: startY + frameH / 2 + (radius * 2 + 10) / 2
		}
	];

	//to find puzzle words with 7 unique letter
	for (let i = 0; i < lines.length; i++) {
		if (lines[i].length === 7) {
			if (lines[i][0] !== lines[i][1] &&
				lines[i][0] !== lines[i][2] &&
				lines[i][0] !== lines[i][3] &&
				lines[i][0] !== lines[i][4] &&
				lines[i][0] !== lines[i][5] &&
				lines[i][0] !== lines[i][6] &&

				lines[i][1] !== lines[i][2] &&
				lines[i][1] !== lines[i][3] &&
				lines[i][1] !== lines[i][4] &&
				lines[i][1] !== lines[i][5] &&
				lines[i][1] !== lines[i][6] &&

				lines[i][2] !== lines[i][3] &&
				lines[i][2] !== lines[i][4] &&
				lines[i][2] !== lines[i][5] &&
				lines[i][2] !== lines[i][6] &&

				lines[i][3] !== lines[i][4] &&
				lines[i][3] !== lines[i][5] &&
				lines[i][3] !== lines[i][6] &&

				lines[i][4] !== lines[i][5] &&
				lines[i][4] !== lines[i][6] &&

				lines[i][5] !== lines[i][6]) {
				puzzleWords.push(lines[i]);
			}
		}
	}

	// For demonstration purposes, create a test array containing
	// a single letter bubble.  You'll probably replace this with
	// code to make seven different bubbles, based on the seven
	// unique letters in the puzzle word.

	//store a random puzzle word to the chosenWord variable everytime the sketch runs
	chosenWord = puzzleWords[int(random(puzzleWords.length))];

	//store value for each bubble in the array bubble
	for (let i = 0; i < 7; i++) {
		bubbles[i] = [createBubble(bubblePosition[i].x, bubblePosition[i].y, chosenWord[i], false)];
		if (i === 0) {
			bubbles[i] = [createBubble(bubblePosition[i].x, bubblePosition[i].y, chosenWord[i], true)];
			centerLetter = chosenWord[i];
		}
	}
	//create three buttons for the game interface: 'Delete', 'Enter', and 'Refresh'
	buttonD = createButton('Delete');
	buttonE = createButton('Enter');
	buttonR = createButton('Refresh');
	buttonD.hide();
	buttonE.hide();
	buttonR.hide();
	
	//to create the two button
	buttonD.mousePressed(deleteButton);
	buttonD.position(startX + frameW / 2 - (radius * 2 + 10) - radius * 1.5, startY + frameH / 2 + (radius * 2 + 10) + radius * 1.5);
	buttonD.size(100, 50);
	buttonD.style('font-size', '20px');

	buttonE.mousePressed(checkLegal);
	buttonE.position(startX + frameW / 2 + radius * 1.5, startY + frameH / 2 + (radius * 2 + 10) + radius * 1.5);
	buttonE.size(100, 50);
	buttonE.style('font-size', '20px');

	buttonR.mousePressed(refreshWord);
	buttonR.position(startX + frameW / 2 - (radius * 0.87 + 10), startY + frameH / 2 + (radius * 2 + 10) + radius * 1.5);
	buttonR.size(100, 50);
	buttonR.style('font-size', '20px');

	//____________________________________________________//
	//for connectFive game
	initializeStone();
	//startScreen();

	//____________________________________________________//
	//for color guess game
	//initiallize the size of the options

	rectWidth = frameW / 10 * 7;
	rectHeight = frameH / 12;
	initiallize();
}