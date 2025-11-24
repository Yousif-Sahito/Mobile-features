var circle = document.getElementById("circle");
  var upBtn = document.getElementById("upBtn");
  var downBtn = document.getElementById("downBtn");

  var angle = 0;

  upBtn.onclick = function() {
      angle -= 90;
      circle.style.transform = "rotate(" + angle + "deg)";
  };

  downBtn.onclick = function() {
      angle += 90;
      circle.style.transform = "rotate(" + angle + "deg)";
  };