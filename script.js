// these are the DIFFERENT SCREENS IN THIS GAME

const MainMenu = document.querySelector(".MainMenu");// this is the main menu/start screen in this game 
const InstructionsPage = document.querySelector(".InstructionsPage");// this is the instruction screen in this game 
const gamePage = document.querySelector(".gamePage");// this is the game screen



// these are the different buttons on the game screen 
const instructionsButton = document.querySelector("#instructionsButton");// this is the instrcution button on the main menu screen 
const BackButtonInstructionScreen = document.querySelector(".BackButtonInstructionScreen");// this is the back bitton on the instruction screen 
const playButton = document.querySelector("#playButton");// this is the paly button on the main  menu screen 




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

})