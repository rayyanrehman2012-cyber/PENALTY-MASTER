// THIS GAME WAS STARTED IN BONUS WEEK # OF THIRDSPACE
//ITS MADE BY ZAYAN AND RAYYAN
// THIS IS WHERE WE DID OUR MAKE UP TIMES (12.2 & 11 HOURS)









// these are the DIFFERENT SCREENS IN THIS GAME
const MainMenu = document.querySelector(".MainMenu");// this is the main menu/start screen in this game 
const InstructionsPage = document.querySelector(".InstructionsPage");// this is the instruction screen in this game 
const gamePage = document.querySelector(".gamePage");// this is the game screen
const scoreScreen = document.getElementById("scoreScreen") // this is the score screen, which will show up when the game is over 







// these are the different buttons on the game screen 
const instructionsButton = document.querySelector("#instructionsButton");// this is the instrcution button on the main menu screen 
const BackButtonInstructionScreen = document.querySelector(".BackButtonInstructionScreen");// this is the back bitton on the instruction screen 
const playButton = document.querySelector("#playButton");// this is the paly button on the main  menu screen 
const pauseButton = document.querySelector(".pauseButton");// this is the pause button on the game screen 
const resumeButton = document.querySelector(".resumeButton");// this is the resume button on the pause menu 
const restartButton = document.querySelector(".restartButton");// this is the restart button on the pause menu 
const ForfeitButton = document.querySelector(".ForfeitButton");// this is the forfeir/quit button o the pause menu screen 
const PlayAnotherButton = document.querySelector("#PlayAnotherButton");// this is the paly again button on the score screen 
const mainMenuButton = document.querySelector("#mainMenuButton");// this is tjhe main meny button on the score screen 







// the are other menues or screen in the game, ( they come under diffferent screens which is why there seperates)
const PauseOverlayScreen = document.querySelector(".PauseOverlayScreen");// this is the pause overly or the screen that shows up when the game s paused(the background)
const GameStart = document.querySelector(".GameStart");// this is the game starting page, that shows hup before the game starts 
const pauseMenu = document.querySelector(".pauseMenu");// this is the pause menu 
const gameoveroverlay = document.querySelector(".gameoveroverlay")// this is the game over overlay screen 







// this is for the score function 
let score = 0;// this hold the value of the score 
const scoreDisplay = document.querySelector(".score");// ths hold the value of the score 
const finalScore = document.querySelector("#finalScore");// this will hold the final score on the score screen 
const finalHighScore = document.querySelector("#HIGHESTSCORE"); // this wll hold the final high score 






//THIS IS FOR THE SCOREING SOUND EFFECTS
const ScoreSound = new Audio("AUDIOS/cheering.mp3");// this will hold the sound whichw ee will play eveyrime the parson scores 
const lose = new Audio("AUDIOS/lose.mp3");// the dink sound 





// these are for the game function like timeres, playing score etc.
const ball = document.querySelector(".ball")// this is the soccer ball in the game 
let gameStarted = false;// tracks weather or not the game has started or now 
let gametimer = 0;//  thiss is the variable that will hold the time 
let gameTIMER; // this will control the times 
const gameTimeDisplay = document.querySelector(".gameTime");// this holds the in game time mer 
const finalTime = document.querySelector("#finalTime");// this hold the final time played and will chow it to yo on the score screen 
let isBallMoving = false;// is the ball cuttently moving?




function StartGameTimeCOuntion(){ // this is te function that will trac te ime whe whe play the game 
    gameTIMER = setInterval(function(){ // start the tiemmer, that refrehes every second 
        gametimer++; // add to the timer once  ( repeats every second, so counts up py one scecond )

        let minutes = Math.floor(gametimer/60); // calculates the minutes 
        let seconds = gametimer % 60; // this calculates thes econds 

        if (minutes<10){ // if the minutes are less than ten then add a zeo as a place holder 
            minutes = "0" + minutes; //  this is what it will add  
        }

        if (seconds<10){ //  if the econd are less than ten then and add the jero as a place holder 
            seconds = "0" + seconds;
        }

        gameTimeDisplay.textContent = "TIME "  +  minutes + ":" + seconds; // this is what it will dsplay on the clocl in the gamepage 

    },1000) 
}

function StopGameTimer(){// this function stops the live time when you puse  the game
    clearInterval(gameTIMER);// clears the timere 
    finalTime.textContent = gameTimeDisplay.textContent.replace("TIME: ", "");// replace the time on the score screen whit te time u have 
}

function ResetGameTimer(){

    clearInterval(gameTIMER);// this stops the time 

    gametimer = 0;// resets the value to zero 

    gameTimeDisplay.textContent = "TIME: 00:00";// this is what the timer will show 

}







/// THIS IS FOR MOVING THE GOALIE 
let goalieMovement;
const goalie = document.querySelector(".goalie")// this is the goalie on the game screen 
let goalieSpeed = 5;// this is the speed of the goalie, which is will move at
let goalieDirection = 1;// this is the direction of the goalie, which will change when he  reaches the end of the neeet
let goaliePosition = 500; // this is the golies position (starting one)

function MoveTheGoalie(){// this fucntion moves the colie 
    
    goaliePosition += goalieSpeed * goalieDirection;// this will animate the goalie 

    if(goaliePosition >=600 || goaliePosition <= 180){ // if the golie reaches the ends of the goal post 
        goalieDirection = goalieDirection  * -1;// changes the goalie direction 
    }

    goalie.style.left = goaliePosition + "px"; // officiall changes the valu within the css 
}







///THIS IS FOR THE COLIE AND BALL COLITION MECHANICS 
let gotlieSave = false;// this checks if the pall hit the golie 

function CheckGoalieSave(){ // checks if the golie svaed the balle 
    const ballPosition = ball.getBoundingClientRect();// gets the ball's position
    const goaliePosition = document.querySelector(".goalieHitbox").getBoundingClientRect();// gets the blocking rage positions 

    if (ballPosition.left<goaliePosition.right && ballPosition.right >goaliePosition.left && ballPosition.top< goaliePosition.bottom && ballPosition.bottom> goaliePosition.top){ // id he ball and goalie are tuchhing in any ways then 

        const catchX = goaliePosition.left+goaliePosition.width/2; //  half of the golkeeps are in terms of width 
        const catchY = goaliePosition.top+goaliePosition.height/2; //  half of the golkeepers area in terms of hight

        gotlieSave = true; // then the goallie has aved the ball 

        const gamePosition = gamePage.getBoundingClientRect(); // hold the value of the game screen pstions 

        clearInterval(goalieMovement);// this stops the goaly from moving again 
        ball.style.left= (catchX  - gamePosition.left) + "px" //  change the value so that it moves 
        ball.style.top = (catchY  - gamePosition.top - 20) + "px" // chang ehte value of the top position as well 
    }
}







/// THIS IS FOR THE HIGH SCORE ON THE GAME SCREEN AND SCORE SCREEN
let HighScore = localStorage.getItem("High-Score")|| 0;// this iwll get the high score from the local storage, or it willshow zero
const highScoreD = document.querySelector(".High-Score")// this is the high score display on the game screen
highScoreD.textContent = "HIGH SCORE: " + HighScore;// this will shwo the high score on the game screen 







//THIS IS FOR THE BALL TRAJECTORY INDICATOR  AND THE BALL MOVEMENT  FUNCTION
const Trajectory =document.querySelector(".Trajectory")// this is the trajectory holder 

function createTrajectory(event){// this is the function that will make the ball trajectory in the game 
    Trajectory.innerHTML = "";// this will clear the previous dots 
    const ballposition = ball.getBoundingClientRect();// this gets the possition of the ball 
    const gamePosition = gamePage.getBoundingClientRect();// this will get the position of the game screen 
    const startingXCordinate = 500;// this will have the starting x cordinate of the ball 
    const startingYCordinate = 445// this will get the y position of the ball 
    const mouseX = event.clientX - gamePosition.left; // this will get the x position of the mouse 
    const mouseY = event.clientY - gamePosition.top;// this will get the y bosition of the mouse 
    const distanceX = mouseX - startingXCordinate;// this gets the x distance value
    const distanceY = mouseY - startingYCordinate;// this get the y distance value S
    
    for(let i = 0; i<=23; i++){// for each of the 23  dots that will be made 
        const position = i / 23;// tis will ge the position the dot 
        const x = startingXCordinate + distanceX * position;// this will get the x cordinat
        const y = startingYCordinate + distanceY * position - 100* 4 *position *(1-position);// this will get the y cordinate and the curve of the indicator

        const dot = document.createElement("div");// this will creat a div for the dot in the html 

        dot.classList.add("TrajectoryDot");// this will add the class to the dots

        dot.style.left = x + "px"; // thsi will give the x value to the dots css 
        dot.style.top = y +"px";// this iwll give the y valus to the dots S
        
        const dotSize = 12 - (position * 8) // this gets the dot size by making the first dot the biggest 

        dot.style.width = dotSize + "px";// give the width 
        dot.style.height = dotSize + "px";// gives the height

        Trajectory.appendChild(dot);// this will add the dot to the div
    }; 
}

gamePage.addEventListener("mousemove",function(event){// iff the mouse moves  
    
    if (gameStarted ===false){// and the game hassent started 
        return; // dont do anything 
    }
    
    // 
    else { // if it has started then 
        createTrajectory(event)// run the funtion 
    }
})

function MoveTheBall(event){// this is the function that will move the pall 

    const gamePosition= gamePage.getBoundingClientRect();// 
    gotlieSave = false;// makes sure that the golei save is off for now 
    isBallMoving = true;// the ball is moving now
    const mouseX= event.clientX - gamePosition.left; // this is the x cordinate of the shot
    const mouseY= event.clientY - gamePosition.top; // this si the y cordinate of the shot 
    const startingX = 500; // this is the starting x cordinate 
    const startingY = 445; // this si the starting y  cordinamre 
    const distanceX = mouseX - startingX;// this the distance it needs to move in the x direction 
    const distanceY = mouseY - startingY;// this is the distance it neeeds to move in the y direction 

    let position = 0; // this si the position variabel 

    let ballMovement = setInterval(function(){// this is the  the function  that  will do th movment 
        position += 0.045 // increases the position at this rate 
        let x = startingX + distanceX * position; // thiis is the x distance  that it will travel 
        let y = startingY + distanceY * position - 100 * 4 * position * (1 - position); // this is the y distance that it will travel 
        ball.style.left = x + "px"; // this changes the left position of the ball in the css 
        ball.style.top = (y - 20) + "px"; // this changes the top positionn  of the ball i the css 
        if (position >= 1){ // if the position is greater than one 
            clearInterval(ballMovement); // stop the movement 
            isBallMoving = false;        
            CheckGoalieSave() // this runs ths colition check function(the goallie save funtion:)

            if (gotlieSave === true){
                gameoveroverlay.style.display = "Flex"
                pauseButton.style.display = "none";

                lose.currentTime = 0; // start the sound from the beigining
                lose.play();// play it 

                gameStarted = false; // game has ended 
                clearInterval(gameTIMER)// stops the timer 
                clearInterval(goalieMovement);// stops the golie 
            }

            else if (gotlieSave === false){ // if the galie didnt save the ball then 
                    
                if(MISSCHECK() === true){
                    gameoveroverlay.style.display = "Flex" // shows 
                    pauseButton.style.display = "none"; // hides 

                    lose.currentTime = 0; // start the sound from the beigining
                    lose.play();// play it 

                    gameStarted = false; // game has ended 
                    clearInterval(gameTIMER)// stops the timer 
                    clearInterval(goalieMovement);// stops the golie 
                }

                else if(GOALCHECK() === true){ // if a goal was scored then 
                    score = score + 10 ;// add posint 
                    HighScore = score;
                    localStorage.setItem("High-Score", HighScore);
                    highScoreD.textContent = "HIGH SCORE: " + HighScore;

                    ScoreSound.currentTime = 0; // start the sound from the beigining
                    ScoreSound.play();// play it 

                    goalieSpeed = goalieSpeed +2;

                    scoreDisplay.textContent = "SCORE: " + score;// update the score display
                    
                    setTimeout(function(){ /// another timer function 

                        ball.style.left = "500px"; // then move the pall back to te oiginal position 
                        ball.style.top = "435px"; // move the ball to the original position 
        
                    },500) // fait half a second 
                }
            }   
        }
    },20)
}






//THIS IS FOR THE ANIMATION OF THE PLAYER KICKING WHEN YOU SHOOT
const PlayerImage = document.querySelector(".PlayerImage");// this si the player image on the game screen 

gamePage.addEventListener("click", function(event){// if the game screen is clicked
    
    
    if (gameStarted === false || isBallMoving === true ||gotlieSave===true|| event.target.closest(".pauseButton") || event.target.closest(".GameStart") || event.target.closest(".pauseMenu")) {// if the game hassent started, or if the tings clicked are the menu or the pause putton ansstuff        
        return; // dont do anything 
    }

    else { // otherwise change the image 

        MoveTheBall(event); //  runn the mving pall function 
        
        Trajectory.innerHTML = "";// this will clear the trajectory after the ball is clicked 

        PlayerImage.src = "IMAGES/gamePlayerKicking.png";// change the image to the kicking player image
        
        setTimeout(function(){// this tracks the time and changes the image back after the click
            PlayerImage.src = "IMAGES/gamePlayerStanding.png";// change the image to the standing player image
        }, 500)//  helf seondd chang ethe image back 
    }
})








//THIS IS FOR THE BUTTON CLICK SOUND EFFECTS 
let buttonClickSound = new Audio("AUDIOS/Click.mp3")// hold the sound file 
function playButtonClickedAudio() {// this is the function that creates the sounds 
    buttonClickSound.currentTime= 0;// the time to play at
    buttonClickSound.play();// play the sound 
    buttonClickSound.volume = 0.2;// the volume of the sound 
}

document.querySelectorAll("button").forEach(function(button){ // find all the button and run this loop for each of them 
    button.addEventListener("click", function(){ // if any button is clicked 
        playButtonClickedAudio(); // use this function 
    })
})







// THIS IS FOR THE SCORING COLITION FUNCTION 
function GOALCHECK(){
    const ballPosition = ball.getBoundingClientRect();// gets the balls postions
    const ScorePosition = document.querySelector(".ScoreHitbox").getBoundingClientRect();//gets the positions for the score hit box

    if (ballPosition.left < ScorePosition.right && ballPosition.right > ScorePosition.left && ballPosition.top < ScorePosition.bottom && ballPosition.bottom > ScorePosition.top){ // if the oal is withing the hit box then 

        return true;// the ball is inside the scoring area
    }
    
    return false;// the ball is outside the scoring area

}







// THIS IS TO CHECK IF YOU MISSED THE BALL COMPLETLY OFFF THE GOAL
function MISSCHECK(){// Check if the ball missed the goal poast 
    const ballPosition = ball.getBoundingClientRect();;// this gets the ball position 
    const netPosition = document.querySelector(".ScoreHitbox").getBoundingClientRect();// this gets the position of the nett 

    if(ballPosition.right < netPosition.left || ballPosition.left > netPosition.right ||  ballPosition.bottom < netPosition.top || ballPosition.top > netPosition.bottom){// if the net is  notinsdie the 

        return true; // missed 
    }

    return false;// didnt miss 
}







//These are the Button functions and screen functions in the canme 
instructionsButton.addEventListener("click", function(){// oif the istruction button is clicked 
    MainMenu.style.display = "none";// the hid the main meny screen 
    InstructionsPage.style.display="block"// then show the instructions page 

})

BackButtonInstructionScreen.addEventListener("click", function(){// oif the istruction button is clicked 
    MainMenu.style.display = "block";// the hid the main meny screen 
    InstructionsPage.style.display="none"// then show the instructions page 

})

playButton.addEventListener("click", function(){// oif the istruction button is clicked 
    MainMenu.style.display = "none";// the hid the main meny screen 
    gamePage.style.display="block"// then show the instructions page 
    GameStart.style.display="flex" // show this page 
    gameoveroverlay.style.display = "none" // hid this page as wells 

})

GameStart.addEventListener("click", function(){// if the game start screen is clicked then 
    GameStart.style.display="none";// hide this
    pauseButton.style.display="block";// show this 
    scoreScreen.style.display="none";// hide this screen 
    gameStarted = true;// the game has started 
    goalieMovement = setInterval(MoveTheGoalie, 20);// starts the goalie movement 
    gotlieSave = false;  // the goal hassent been saved yets 
    score = 0;// resets the score
    scoreDisplay.textContent = "SCORE: 0";// resets the score 
    ResetGameTimer();// resets the times 
    StartGameTimeCOuntion(); // this will start the game time counting 
    goalieSpeed = 5;// reset the goalie speed 


});

pauseButton.addEventListener("click", function(){//if the game is paused then 
    pauseMenu.style.display="block";//show this 
    PauseOverlayScreen.style.display = "block";///show this 
    scoreScreen.style.display = "none";// hides this screen  as well 
    clearInterval(goalieMovement);// stops the goalie movements 
    clearInterval(gameTIMER);// this will pause the time keeping of the came 
})

resumeButton.addEventListener("click", function(){// if the resume button on the page is clicked 
    pauseMenu.style.display="none";// hide this 
    PauseOverlayScreen.style. display= "none"// hides this 
    scoreScreen.style.display="none"; // hides this as well 
    goalieMovement = setInterval(MoveTheGoalie,20);// starts the goali movement 
    StartGameTimeCOuntion(); // this will resume the timer 
})

restartButton.addEventListener("click", function(){// if the restart game button is clicked 
    pauseMenu.style.display="none";//hides this 
    PauseOverlayScreen.style.display="none"//hides this 
    gamePage.style.display = "block";// show this 
    GameStart.style.display = "flex";// show this 
    pauseButton.style.display = "none"; // hide this 
    scoreScreen.style.display="none";// hides this screen as well 
    clearInterval(goalieMovement);// stops the goalie movement
    ResetGameTimer();// resets the timer to zero
    gameStarted = false;// the game hassent started 
    gotlieSave = false;
    score = 0;// resets the score
    scoreDisplay.textContent = "SCORE: " + score;// updates the score display
    goaliePosition = 500;// resets the goalie's position
    goalieDirection = 1;// resets the goalie's direction
    goalie.style.left = goaliePosition + "px";// moves the goalie back to the starting position
    ball.style.left = "500px";// reset the ball's horizontal position
    ball.style.top = "435px";// reset the ball's vertical position
    goalieSpeed = 5;// reset the goalie speed 

})

ForfeitButton.addEventListener("click", function(){// if the forfeir button is clicked then 
        pauseMenu.style.display="none";// hides this page;
        PauseOverlayScreen.style.display = "none";// hides this page as well 
        gamePage.style.display="none";// hides this as well
        finalScore.textContent = score;// show this score 
        scoreScreen.style.display="block";// shows this screen to the person  
        StopGameTimer();// thiss will stop the timer and show the time on the score screen 
        ResetGameTimer();// this wil reset the timer 
        gotlieSave = false;// the golie didnt tave the ball 
        goalieSpeed = 5;// reset the goalie speed 
        finalHighScore.textContent = HighScore;// the highscore 

})

PlayAnotherButton.addEventListener("click", function(){// if the play again button on the score scrreen is cliciedk then 
    scoreScreen.style.display="none";// hide this page;
    gamePage.style.display="block";// hide this page;
    GameStart.style.display="flex";// hide 
    pauseMenu.style.display="none";// hide 
    pauseButton.style.display="none"; // show
    gameStarted = false;// the game hassent started yet 
    score = 0;// to reset the score 
    scoreDisplay.textContent = "SCORE: 0"; // to reset the score 
    gameoveroverlay.style.display = "none" // hid this page as wells 
    goalie.style.left = goaliePosition + "px";// moves the goalie back to the starting position
    ball.style.left = "500px";// reset the ball's horizontal position
    ball.style.top = "435px";// reset the ball's vertical position
     goalieSpeed = 5;// reset the goalie speed 


})

mainMenuButton.addEventListener("click", function(){// if the main menu button is clicked then 
    scoreScreen.style.display="none";// hide this page;
    gamePage.style.display="none";// hide this page;
    MainMenu.style.display="block";// show this page 
    score = 0; // to reset the score 
    scoreDisplay.textContent = "SCORE: 0"; // to reset the score 
    goalieSpeed = 5;// reset the goalie speed 
})

gameoveroverlay.addEventListener("click", function(){// if the game over overlay is clicked then 

    finalScore.textContent = score; // show the final score
    StopGameTimer(); // stop timer and transfer final tim
    gamePage.style.display = "none";// hid the game page 
    scoreScreen.style.display = "block"// show the score screen 
    finalHighScore.textContent = HighScore;// shows the high score 
})

