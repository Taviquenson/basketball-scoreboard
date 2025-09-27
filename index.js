let homePoints = 0
let guestPoints = 0

let homeScore = document.getElementById("home-score");
homeScore.innerText = homePoints;
let guestScore = document.getElementById("guest-score");
guestScore.innerText = guestPoints;


function onePointHome() {
    homePoints += 1;
    homeScore.innerText = homePoints;
}
function twoPointsHome() {
    homePoints += 2;
    homeScore.innerText = homePoints;
}
function threePointsHome() {
    homePoints += 3;
    homeScore.innerText = homePoints;
}

function onePointGuest() {
    guestPoints += 1;
    guestScore.innerText = guestPoints;
}
function twoPointsGuest() {
    guestPoints += 2;
    guestScore.innerText = guestPoints;
}
function threePointsGuest() {
    guestPoints += 3;
    guestScore.innerText = guestPoints;
}
