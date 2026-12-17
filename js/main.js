(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-screen]");
    if (target) {
      window.CryoUI.showScreen(target.dataset.screen);
      return;
    }
    if (event.target.id === "playButton") window.CryoGame.start(0);
    else if (event.target.id === "pauseButton") window.CryoGame.pause();
    else if (event.target.id === "resumeButton") window.CryoGame.resume();
    else if (event.target.id === "restartButton" || event.target.id === "retryButton") window.CryoGame.retry();
    else if (event.target.id === "continueButton") window.CryoGame.startNext();
    else if (event.target.id === "victoryReplay") window.CryoGame.start(0);
    else if (event.target.id === "muteButton") {
      var muted = window.CryoGame.toggleSetting("muted");
      event.target.textContent = muted ? "OFF" : "ON";
      event.target.setAttribute("aria-pressed", String(muted));
    } else if (event.target.id === "motionButton") {
      var reduced = window.CryoGame.toggleSetting("reducedMotion");
      event.target.textContent = reduced ? "ON" : "OFF";
      event.target.setAttribute("aria-pressed", String(reduced));
    }
  });

  var muteButton = document.getElementById("muteButton");
  var motionButton = document.getElementById("motionButton");
  var muted = window.CryoGame.getSetting("muted");
  var reduced = window.CryoGame.getSetting("reducedMotion");
  muteButton.textContent = muted ? "OFF" : "ON";
  muteButton.setAttribute("aria-pressed", String(muted));
  motionButton.textContent = reduced ? "ON" : "OFF";
  motionButton.setAttribute("aria-pressed", String(reduced));
})();
