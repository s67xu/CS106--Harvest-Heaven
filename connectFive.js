function displayTurn() {
	if (gameStarted === true) {
		// Position for the turn indicator
		let posX = width / 2 - frameH / 2;
		let posY = startY + 20;

		// Set up text properties
		textSize(20);
		fill(0); // Black text
		noStroke();
		textAlign(LEFT, CENTER);

		// Determine the current turn's color
		let turnText;
		if (stoneColour) {
			turnText = "Pink's turn";
		} else {
			turnText = "Blue's turn";
		}
		fill("#EDECD6");
		noStroke();
		rect(posX, posY - 15, frameH, 17);

		// Display turn information
		fill(0);
		text(turnText, posX, posY - 5);

		// Optionally, draw a small circle with the current turn's color beside the text
		let circleColor;
		if (stoneColour) {
			circleColor = "pink";
		} else {
			circleColor = "skyblue";
		}
		fill(circleColor);
		circle(posX + 150, posY - 5, 20);
	}
}

function initializeStone() {
	//initialize each position state
	for (let i = 0; i < 361; i++) {
		arr[i] = true;
	}
	//initialize each stone position
	let gap = frameH / 20;
	for (let i = 0; i < 19; i++) {
		pX[i] = (width / 2 - frameH / 2) + gap;
		pY[i] = startY + gap;
		gap += frameH / 20;
	}
}

function startScreen() {
	//display start screen
	noStroke();
	background("#EDECD6");
	textAlign(CENTER, CENTER);
	textSize(40);
	textFont("Lucida Console");
	fill(0);
	text("Connect 5", width / 2, height / 2);
	textSize(15);
	textFont("Garamond");
	text("Connect 5 stone of the same color in a row", width / 2, height / 2 + 40);
	text("horizontally, vertically or diagonally to win the game", width / 2, height / 2 + 60);
	textSize(20);
	textFont("Courier New");
	text("press 's' to start game", width / 2, height / 2 + 100);
}

function drawBoard() {
	//draw board
	fill("#F5F5D8");
	strokeWeight(1);
	square(width / 2 - frameH / 2 + frameH / 20, startY + frameH / 20, frameH - frameH / 10);
	//draw board lines
	for (let x = 0; x < frameH - frameH / 20; x += frameH / 20) {
		for (let y = 0; y < frameH - frameH / 20; y += frameH / 20) {
			stroke("black");
			strokeWeight(1);
			line(width / 2 - frameH / 2 + frameH / 20 + x, startY + frameH / 20, width / 2 - frameH / 2 + frameH / 20 + x, startY + frameH - frameH / 20);
			line(width / 2 - frameH / 2 + frameH / 20, startY + frameH / 20 + y, width / 2 + frameH / 2 - frameH / 20, startY + frameH / 20 + y);
		}
	}
	//instruction on the board
	textAlign(CENTER, CENTER);
	textSize(15);
	noStroke();
	textFont("Courier New");
	fill("black");
	text("press 'space bar' to replay the game", width / 2, startY + frameH);
}

function circleHit(x1, y1, x2, y2, r) {
	let d = dist(x1, y1, x2, y2);
	return d < r;
}

function checkWin(x, y, color) {
	//check for four directions stones' formed line
	//horizontal, vertical, diagonal stones that form the lines
	return checkLine(x, y, 1, 0, color) || checkLine(x, y, 0, 1, color) || checkLine(x, y, 1, 1, color) || checkLine(x, y, 1, -1, color);
}

function checkLine(x, y, dx, dy, color) {
	//initialize the number for line(1 because 0 is a point)
	let count = 1;
	//check for defualt direction
	count += countStones(x, y, dx, dy, color);
	//check for oppsite direction 
	count += countStones(x, y, -dx, -dy, color);
	//win if there are 5 stone placed
	return count >= 5;
}

function countStones(x, y, dx, dy, color) {
	//initialize the counting for stone
	let count = 0;
	//initialize the number for stone
	let i = 1;
	//check if same colour of stone is been placed
	//check if stone are placed inside board
	while (i < 5 && x + dx * i >= 0 && x + dx * i < 19 && y + dy * i >= 0 && y + dy * i < 19 && arr[(x + dx * i) * 19 + (y + dy * i)] === color) {
		count++;
		i++;
	}
	return count;
}

function displayWin(color) {
	textSize(32);
	fill(0);
	textAlign(CENTER);
	noStroke();
	//dispaly the win text with which side of the colour
	text(color + " wins!", width / 2, startY + frameH / 2);
	//play win sound if text are showing
	win.play();
}