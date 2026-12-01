
let homeScore = document.getElementById("home-score");
let awayScore = document.getElementById("away-score");

homeScore.textContent = 0;
awayScore.textContent = 0;

function addOneHome(){
    homeScore.textContent = parseInt(homeScore.textContent) + 1;
}
function addTwoHome(){
    homeScore.textContent = parseInt(homeScore.textContent) + 2;
}

function addThreeHome(){
    homeScore.textContent = parseInt(homeScore.textContent) + 3;
}

function addOneAway(){
    awayScore.textContent = parseInt(awayScore.textContent) + 1;
}

function addTwoAway(){
    awayScore.textContent = parseInt(awayScore.textContent) + 2;
}

function addThreeAway(){
    awayScore.textContent = parseInt(awayScore.textContent) + 3;
}


function resetScores(){
    homeScore.textContent = 0;
    awayScore.textContent = 0;
}
