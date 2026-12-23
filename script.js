// Selecting HTML elements

const loginBtn = document.getElementById("loginBtn");

const loginPopup = document.getElementById("loginPopup");

const closeBtn = document.getElementById("closeBtn");

const loginForm = document.getElementById("loginForm");


// Open login popup

loginBtn.addEventListener("click", function(event) {

    event.preventDefault();

    loginPopup.style.display = "flex";

});


// Close popup using X button

closeBtn.addEventListener("click", function() {

    loginPopup.style.display = "none";

});


// Close popup by clicking outside

loginPopup.addEventListener("click", function(event) {

    if (event.target === loginPopup) {

        loginPopup.style.display = "none";

    }

});


// Submit login form

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    alert("Login submitted successfully!");

    console.log("Username:", username);

    // Do not print real passwords in production.

    loginPopup.style.display = "none";

});


// Close popup using Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        loginPopup.style.display = "none";

    }

});




// Select all four quadrants

const quadrants = document.querySelectorAll(".quadrant");


// Different colors for each quadrant

const colors = [

    "red",
    "blue",
    "green",
    "yellow"

];


// Variables for timer and active quadrant

let resetTimer;

let activeQuadrant = null;


// Add mouse movement event to each quadrant

quadrants.forEach(function(quadrant, index) {

    quadrant.addEventListener("mousemove", function() {


        // Clear previous timer

        clearTimeout(resetTimer);


        // Reset previous quadrant color

        if (activeQuadrant !== null &&
            activeQuadrant !== quadrant) {

            activeQuadrant.style.backgroundColor = "white";

        }


        // Change current quadrant color

        quadrant.style.backgroundColor = colors[index];


        // Store active quadrant

        activeQuadrant = quadrant;


        // Reset color when mouse stops moving

        resetTimer = setTimeout(function() {

            quadrant.style.backgroundColor = "white";

            activeQuadrant = null;

        }, 250);


    });

});


// Reset all quadrants when mouse leaves the webpage

document.addEventListener("mouseleave", function() {

    clearTimeout(resetTimer);

    quadrants.forEach(function(quadrant) {

        quadrant.style.backgroundColor = "white";

    });

    activeQuadrant = null;

});
