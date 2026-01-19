/****************************************************************************************************************************************/
//user defined function color Guess game
/****************************************************************************************************************************************/

//initiallize all the variable
function initiallize() {
	screenTime = 10;
	chosenColorRow = int(random(table.getRowCount())); //choose a new color
	for (let i = 0; i < 5; i++) {
		let v = int(random(table.getRowCount())); //randomly choose a color from the table
		if (v !== chosenColorRow) { //only when it's not same as the correct answer
			colorcheck[i] = {
				name: table.get(v, "color_name"),
				ans: false,
				col: false
			}
		}
	}

	//change the rectangle that holds the correct answer
	correctRect = int(random(5));
	colorcheck[correctRect] = {
		name: table.get(chosenColorRow, "color_name"),
		ans: true
	}

	//initiallize the x and y position of each rectangle
	let y = frameH / 3.5 + frameH / 4 + 10;
	for (let i = 0; i < colorcheck.length; i++) {
		position[i] = {
			x: startX + frameW / 2,
			y: startY + y
		}
		y += 60;
	}
}