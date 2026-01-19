let currentScreen = 'farm'; //variable that keeps track of the displaying screen
let dialogue; //variable to load the image of dialogue
/****************************************************************************************************************************************/
//for farm
/****************************************************************************************************************************************/
let rule; //variable to load the image of rule icon
let farmInfo; //variable to hold the html text of information of different tools in the farm
let ruleInfoLeft; //variable to hold the html text of information of the game for displaying on the left side of the book
let ruleInfoRight; //variable to hold the html text of information of the game for displaying on the right side of the book
let currentPage = 1; //variable to keep track of the current displaying page of the book

let land; //variable to hold the picture of land
let scroll; //variable to hold the picture of scroll for rule icon
let book; //variable to hold the picture of book for displaying the rules
let dollar; //variable to hold the picture of gold coin
let star; //variable to hold the picture of exp star
let leaf; //variable to hold the picture of shoots
let seed; //variable to hold the picture of seed
let sickle; //variable to hold the picture of skickle
let tomato; //variable to hold the picture of tomato
let tomatoGrow; //variable to hold the picture of growing stage of tomato
let corn; //variable to hold the picture of corn
let cornGrow; //variable to hold the picture of growing stage of corn
let wheat; //variable to hold the picture of wheat
let wheatGrow; //variable to hold the picture of growing stage of wheat
let carrot; //variable to hold the picture of carrot
let carrotGrow; //variable to hold the picture of growing carrot

let colorGuess; //variable to hold the picture of colorGuess
let spellingBee; //variable to hold the picture of spellingBee
let connectFive; //variable to hold the picture of connectFive

let currentSelection = 'current selection...'; //variable to keep track of what was being selected in the farm screen
let landState = false; //variable to keep track of if land was selected
let sickleState = false; //variable to keep track of if sickle was selected
let wheatState = false; //variable to keep track of if wheat was selected
let cornState = false; //variable to keep track of if corn was selected
let carrotState = false; //variable to keep track of if carrot was selected
let tomatoState = false; //variable to keep track of if tomato was selected

let spellingBeeState = false; //variable to keep track of if spellingBess was selected
let connectFiveState = false; //variable to keep track of if connectFive was selected
let colorGuessState = false; //variable to keep track of if colorGuess was selected
let ruleState = false; //variable to keep track of if rule was selected

let money = 100; //variable to keep track of the money owned
let level = 0; //variable to keep track of the level
let exp = 0; //variable representing the game level;

//arrays to calculate the legal positions to place farm
let legalX = [];
let legalY = [];
let legalXmove = [
	[],
	[]
];
let legalYmove = [];
let occupation = [];
let timer = [];

let gridState = false; //toggle between displaying the grid on canvas

let numCol; //variable to hold the amount of the column of legal grass land
let numRow; //variable to hold the amount of the row of legal grass land
let spaceH; //variable to represent the gap between the grid horizontally
let spaceV; //variable to represent the gap between the grid vertically

//let gameFrame; 
//the image name
let frameW; //variable to represent the width of the current game frame (which will increase as level goes up)
let frameH; //variable to represent the height of the current game frame (which will increase as level goes up)
let startX; //variable to represent the x value of the up left point of the current game frame
let startY; //variable to represent the y value of the up left point of the current game frame

/****************************************************************************************************************************************/
//for spelling bee
/****************************************************************************************************************************************/
let buttonD;
let buttonE;
let buttonR;

let lines; //to load the txt file
let radius = 40; //the bubble radius
let count = 1; //variable used to store in the dictionary to show the word order when displaying it as a list beside
let puzzleWords = []; //to hold all the possible puzzle Words
let check = {}; //a dictionary to hold the guessed words
let chosenWord; //variable to hold a randomly chosen word from all the possible puzzle words when the sketch run
let centerLetter; //variable to keep track of the center letter in the yellow bubble
let bubbles = []; //an array to hold basic information for each buble
let guessWord = []; //an array to hold the letter being pressed and store the word
let bubblePosition = []; //an array to hold the x and y position of the six bubble
let score = 0; //a variable to keep track of the score earned
let feedbackTime; //a variable to help the feedback stay on the sketch for a few seconds
let feedback; //a variable to display different feedback on screen

let buttonSound; //sound effect when clicking the button
let errorSound; //sound effect when the word being checked is illegal
let correctSound; //sound effect when the word being checked is legal

/****************************************************************************************************************************************/
//for Connect Five game
/****************************************************************************************************************************************/
//initialize game state
let gameStarted = false;

//create an arrey for each position state for the board 
let arr = [];

//create arrey for the x and y position for each stone
let pX = [];
let pY = [];

//initialize the stone colours state
let stoneColour = false;

//initialize sound effect
let place;
let win;

/****************************************************************************************************************************************/
//for color guess game
/****************************************************************************************************************************************/
let table; //variable to load the csv file
let chosenColorRow; //variable to hold a random chosen color as the correct answer
let correctRect; //variable to represent the rectangle of where the correct answer is placed
let correctScore = 0; //variable to keep track of the correct score earned
let totalScore = 0; //variable to keep track of the total round played
let rectWidth; //variable to represent the option rectangle's width
let rectHeight; //variable to represent the option rectangle's height
let position = []; //array to hold the x and y position of each rectangle
let colorcheck = []; //array that hold the information of each option including the color name and boolean value indicating if it's right or wrong answer

let screenSecond = 60; //variable for counting down the milliseconds
let screenTime = 10; //variable for counting down the seconds