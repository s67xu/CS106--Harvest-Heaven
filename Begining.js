// README
/*
<Harvest Haven>
<Sofia Xu>
<21082052>
<Annora Zhu>
<21057605>

INSTRUCTIONS
<explain what your program does and how to use it
Our program is a farm simulation game where when you start the game, you will be given 100 coins by defult, 
buying the soil land and seeds will all consume your coins. By collecting the ripe crops you may earn money
back and also grow your experience which we call 'exp'. By pressing the land icon, you may see all the legal
positions you are able to place your soil land while moving your mouse on the canvas, by clicking your mouse,
the land may be placed and the money goes down. By clicking one the crop icons you may choose what crop you
want to grow on the land, when you click on the soil land with either crop, there will be a seed appearing on
the land and grow as time accumalates. There are in total 3 stage of a crop, the seed stage, the shoots stage
and the ripe stage, when the crop reaches to ripe stage, by clicking on the sickle icon you may be able to
collect the ripen crop by clicking on them, then you'll notice your money and exp increased.

When you press space bar, a white grid will appear with a timer on top of each land, this is all the legal 
positions to place your land and the timer is the time left for the current crop to ripe, at the same time, 
while you are pressing space bar, you may drag the screen to move. In total I set up 10000 legal grid so 
there are 10000 grid you may view by dragging.

On the right bottom side, there is an icon with scroll image on, that is an overall introduction of this game,
by clicking it, there will be an opened book poping up, and the text will appear as a html text, you can scroll
down if there is an over flow. By pressing on the arrow at the bottom of the page, you can move to the next page.
This introduction also include the rule explanation of the three little games we setted up in the game. Which are
Spelling Bee, Connect Five and Color Guess. Their icon are displayed on top of the rule icon. By playing these
games, you may earn coins according to the scores earned in the little game, therefore even if you ran out of money
you can still earn money from the game.

In the main farm game, there is a pink dialogue box placed at the bottom which will display a detailed information
for each current selection, for example when you click on the wheat icon, a detailed information of wheat with how
it is being used, how much it cost, how much it can earn and how many second does it need to ripe. On the top of the
screen, there is also a text box displaying what is your current selection, if nothing is selected,it will display 
as 'current selection...'.

On the upper right corner, there are two line of text displaying as the amount of money and exp owned at the point.
>

FEATURES
<List the JavaScript and P5.js features you used in the Final Project, 
from the list in the project specification, with a brief description 
of how/where each is used

1. Loading and displaying raster images (JPG, PNG)
		This function is mainly used to display images like the farm land, the tool icons, the plants 
		and the seads etc.

2. Sounds
		This function is mainly used in the small games of spelling Bess, color Guessing and connect Five.

3. Mouse or keyboard interaction
		MousePressed:
			This function is mainly used to interact between the icons to determine weather it is being pressed 
			or to play the 3 little games spellingBee, connectFive and color guess
		KeyPressed:
			This function is mainly used to interact with the grid for placing the soil land in the farm game 
			and within the 3 little games

4. Loading a text file and using its contents
		This function is mainly used for displaying the rules and instuctions of the game

5. Using JavaScript objects as dictionaries
		This function is mainly used for the little game spelling Bee to interact and store the words guessed and 
		check if they are legal words

6. Drawing advanced shapes (beginShape() / vertex() / endShape())
		This function is mainly used for displaying the legal parallelogram shaped position for placing a soil land　

7. Effective use of random()
		This function is mainly used for the little game Color Guess for choosing random color for people to guess 
		and spelling Bee to randomly choose letters for people to guess

8. Direct manipulation
		This function is mainly used for moving the grass land around while pressing spacebar, it is controlled by mouse dragged function

9. User interface widgets via createButton()
		This function is mainly used for interacting in the spellingBee game to check if the guessed word is legal 
		or to refresh with a new set of letters or to delet the current guess letter

10. Displaying HTML in a <div> element (avoid using noCanvas()—without a canvas, it would
be difficult to choose a sufficient number of features from this list)
		This function is mainly used for displaying the rules and instructions of the game in the farm screen and when pressing the rule icon

11. Loading a CSV file as a table and using its contents / saving a table
		This function is mainly used for the little game color Guess game to load random colors and color names

12. Loading a file as a JSON object and using its contents / saving a JSON object
		This function is mainly used for displaying the information of the game, we created a json file to store all the information of the
		game tools

>

CODE QUALITY AND VISUAL DESIGN
<Our game is designed to provide players a platform to relax their anxiety and pressure from daily life, we used a lot of hand draw details
on the visual aspect to enhance the player's interactive experience. The game is being tested multiple times where it's very smooth while 
interacting between different screen, so far we can barely find any bug. Each function in this game is dedicated for players to gain satisfication
in order to release stress, every little option in the game have a response to the use's control where made it very easy to understand and interact
with. We also have a nearly unlimited land for the player to exert their talent, they can place land at anywhere they want and create any pattern
they want. There are also build in little games for players to have brand new experience when they are tired or waiting for their crop to grow.>

RELEASE
I <Sofia Xu> <Annora Zhu> grant permission to CS 106 course staff to use
my Final Project program and video for the purpose of promoting CS 106.
<if you don't grant permission, erase the line above>
*/

// all code goes below here ....
/****************************************************************************************************************************************/

//user defined function for cover part of the screen, will shrink as exp increase, to create a feeling of unlocking more grass land
function gameFrame() {
	stroke(0);
	strokeWeight(startX);
	line(startX / 2, 0, startX / 2, height);
	line(width - startX / 2, 0, width - startX / 2, height);
	strokeWeight(startY);
	line(0, startY / 2, width, startY / 2);
	line(0, height - startY / 2, width, height - startY / 2);
}

