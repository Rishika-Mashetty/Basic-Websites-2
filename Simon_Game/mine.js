var choice = ["red", "green", "yellow", "blue"];
var level = 0;
var started = false;
var colorchosenarray = [];
var colorgeneratedarray = [];
var index = 0;
alert("hello");
$(document).keypress(() => {
  if (!started) {
    $(".heading").text(`Level-${level}`);
    started = true;
    index = 0;
    randomchosing();
  }
});

function randomchosing() {
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = choice[randomNumber];
  console.log("random color:" + randomChosenColour);
  colorgeneratedarray.push(randomChosenColour);
  console.log("random color array:" + colorgeneratedarray);
  playSound(randomChosenColour);
  animatePress(randomChosenColour);
}

$(".btn").click(function () {
  var colorchosen = $(this).attr("id");
  index += 1;
  colorchosenarray.push(colorchosen);
  playSound(colorchosen);
  animatePress(colorchosen);
  console.log(`colorchosen:${colorchosen}`);
  console.log(" color chosen array:" + colorchosenarray);
  chosenchecking(colorchosenarray.length - 1);
});

function chosenchecking(index) {
  if (colorchosenarray[index] === colorgeneratedarray[index]) {
    if (colorchosenarray.length === colorgeneratedarray.length) {
      level += 1;
      $(".heading").text(`Level-${level}`);
      colorchosenarray = [];
      setTimeout(function () {
        randomchosing();
      }, 1000);
      index = 0;
    }
  } else {
    wrong();
  }
}

function wrong() {
  playSound("wrong");
  $(".heading").text(`GAME OVER.PRESS ANY KEY TO CONTINUE`);
  colorchosenarray = [];
  colorgeneratedarray = [];
  level = 0;
  index = 0;
  started = false;
}

function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}
