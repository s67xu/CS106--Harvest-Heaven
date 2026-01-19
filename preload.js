//All image use are from https://www.flaticon.com
//All sound effect use are from https://pixabay.com

//upload sound and image for visual displaying
//upload table, json file for rule set up 
function preload() {
	//____________________________________________________//
	dialogue = loadImage('IMG_6970.PNG');
	rule = loadJSON('CSinstruction.json');
	
	//for farm game
	scroll = loadImage('scroll.png');
	book = loadImage('book-294466_1280.png');
	land = loadImage('tian.png');
	dollar = loadImage('dollar.png');
	star = loadImage('star.png');

	leaf = loadImage('sprout.png');
	seed = loadImage('sunflower-seed.png');

	sickle = loadImage('sickle-7846852_1280.png');
	wheat = loadImage('wheat.png');
	corn = loadImage('corn.png');
	carrot = loadImage('carrot.png');
	tomato = loadImage('tomato.png');

	wheatGrow = loadImage('wheat-2.png');
	cornGrow = loadImage('corn-2.png');
	carrotGrow = loadImage('carrot-2.png');
	tomatoGrow = loadImage('tomato-2.png');

	colorGuess = loadImage('jigsaw.png');
	spellingBee = loadImage('bee.png');
	connectFive = loadImage('game.png');

	//____________________________________________________//
	//for spellingBee screen
	lines = loadStrings("words.txt");
	buttonSound = loadSound("click-button-140881.mp3");
	errorSound = loadSound("error-126627.mp3");
	correctSound = loadSound("correct-156911.mp3");
	
		//____________________________________________________//
	//for connectFive screen
	//load sound
	place = loadSound("ficha-de-ajedrez-34722.mp3");
	win = loadSound("success-fanfare-trumpets-6185.mp3");

	//____________________________________________________//
	//for color guess screen
	table = loadTable("colours.csv", "header");
}