let homeCount = document.getElementById("home-count")
let guestCount = document.getElementById("guest-count")

let homeScore = 0
let guestScore = 0

function addOneHome(){
    homeScore += 1
    homeCount.textContent=homeScore
}

function addTwoHome(){
    homeScore += 2
    homeCount.textContent=homeScore
}

function addThreeHome(){
    homeScore += 3
    homeCount.textContent=homeScore
}

function addOneGuest(){
    guestScore += 1
    guestCount.textContent=guestScore
}

function addTwoGuest(){
    guestScore += 2
    guestCount.textContent=guestScore
}

function addThreeGuest(){
    guestScore += 3
    guestCount.textContent=guestScore
}