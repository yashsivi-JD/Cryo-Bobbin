(function () {
  "use strict";

  var screenNames = ["mainMenu", "levelSelect", "howTo", "settings", "pauseMenu", "levelComplete", "gameOver", "victory"];

  function showScreen(name) {
    screenNames.forEach(function (screenName) {
      var screen = document.getElementById(screenName);
      if (screen) screen.classList.toggle("active", screenName === name);
    });
    document.getElementById("hud").classList.toggle("active", name === "playing");
  }

  function setText(id, value) {
    var element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  window.CryoUI = {
    showScreen: showScreen,
    setText: setText,
    renderLevels: function (levels, startLevel) {
      var completed = window.CryoStorage.progress();
      var grid = document.getElementById("levelGrid");
      var rack = document.getElementById("menuProgress");
      grid.textContent = "";
      rack.textContent = "";
      levels.forEach(function (level, index) {
        var unlocked = index === 0 || completed.indexOf(index - 1) !== -1;
        var card = document.createElement("button");
        card.className = "level-card" + (unlocked ? "" : " locked");
        card.disabled = !unlocked;
        card.setAttribute("aria-label", "Level " + (index + 1) + ": " + level.name + (unlocked ? "" : ", locked"));
        card.innerHTML = "<b>" + String(index + 1).padStart(2, "0") + "</b><strong>" + level.name + "</strong><small>" + level.difficulty + "</small>";
        if (unlocked) card.addEventListener("click", function () { startLevel(index); });
        grid.appendChild(card);
        var marker = document.createElement("span");
        marker.className = completed.indexOf(index) !== -1 ? "done" : "";
        marker.setAttribute("aria-label", completed.indexOf(index) !== -1 ? "Level " + (index + 1) + " complete" : "Level " + (index + 1) + " incomplete");
        rack.appendChild(marker);
      });
    },
    updateHud: function (levelIndex, level, player, remaining, time) {
      setText("levelNumber", String(levelIndex + 1).padStart(2, "0"));
      setText("difficultyText", level.difficulty);
      setText("levelName", level.name);
      setText("timerText", " " + String(Math.floor(time / 60)).padStart(2, "0") + ":" + String(Math.ceil(time % 60)).padStart(2, "0"));
      setText("threadText", Math.max(0, Math.ceil(remaining)) + "%");
      setText("connectionCount", player.connections.length);
      setText("connectionTotal", level.sequence.length);
      var fill = document.getElementById("spoolFill");
      fill.style.height = Math.max(0, Math.min(100, remaining)) + "%";
      var objective = level.sequence[player.connections.length];
      setText("objective", objective
        ? "Connect Bobbin " + (objective[0] + 1) + " to Bobbin " + (objective[1] + 1) + (player.selected === objective[0] ? " — select target" : "")
        : "Seam sequence complete");
    },
    saveCompletion: function (levelIndex) {
      if (!window.CryoStorage.completeLevel(levelIndex)) {
        setText("objective", "Progress could not be saved in this browser.");
      }
    },
    settings: function () {
      return window.CryoStorage.settings();
    },
    saveSettings: function (settings) {
      if (!window.CryoStorage.saveSettings(settings)) {
        setText("objective", "Settings could not be saved in this browser.");
      }
    }
  };
})();
