
// ---------- Button animations ----------
function setupButtons() {
  var classNames = ["order_btn", "menu_btn", "story-btn", "send-btn"];

  for (var c = 0; c < classNames.length; c++) {
    var buttons = document.getElementsByClassName(classNames[c]);

    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];


      button.style.transition = "transform 0.2s";

      
      button.onmouseover = function () {
        this.style.transform = "scale(1.1)";
      };

      
      button.onmouseout = function () {
        this.style.transform = "scale(1)";
      };

      
      button.onmousedown = function () {
        this.style.transform = "scale(0.95)";
      };

      
      button.onmouseup = function () {
        this.style.transform = "scale(1.1)";
      };
    }
  }
}

window.addEventListener("load", setupButtons);
// ---------- Welcome popup on the home page ----------
function showWelcome() {
  var heading = document.querySelector(".hero h1");

  // If there is no .hero on this page (not index.html), stop
  if (heading == null) {
    return;
  }

  document.getElementById("welcomePopup").style.display = "flex";
}

function closeWelcome() {
  document.getElementById("welcomePopup").style.display = "none";
}

var opacity = 0;
var timer;

// This runs again and again, and makes the page a little more visible each time
function fadePage() {
  opacity = opacity + 0.05;

  var sections = document.getElementsByTagName("section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].style.opacity = opacity;
  }

  // Stop when the page is fully visible
  if (opacity >= 1) {
    clearInterval(timer);
  }
}

// This runs once when the page loads
function startTransitions() {
  fadePage();
  timer = setInterval("fadePage()", 50);
}
