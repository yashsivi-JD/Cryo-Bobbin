(function () {
  "use strict";

  var canvas = document.getElementById("gameCanvas");
  var context = canvas.getContext("2d");
  var levels = window.CryoLevels;
  var player = window.CryoPlayer.create();
  var settings = window.CryoUI.settings();
  var state = "menu";
  var levelIndex = 0;
  var remaining = 100;
  var timeLeft = 0;
  var elapsed = 0;
  var phaseSeconds = 0;
  var lastTick = 0;
  var obstacles = [];
  var pointer = { x: 0, y: 0, known: false };
  var levelStart = null;
  var notice = "";
  var noticeUntil = 0;

  function showNotice(message) {
    notice = message;
    noticeUntil = performance.now() + 1800;
    window.CryoUI.setText("objective", message);
  }

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    var bounds = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(bounds.width * ratio));
    canvas.height = Math.max(1, Math.round(bounds.height * ratio));
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function dimensions() {
    var bounds = canvas.getBoundingClientRect();
    return { width: bounds.width, height: bounds.height };
  }

  function start(index) {
    levelIndex = Math.max(0, Math.min(levels.length - 1, index));
    levelStart = levels[levelIndex];
    player = window.CryoPlayer.create();
    remaining = levelStart.thread;
    timeLeft = levelStart.seconds;
    elapsed = 0;
    phaseSeconds = 0;
    notice = "";
    obstacles = window.CryoObstacles.create(levelStart.fractures, dimensions().width, dimensions().height);
    state = "playing";
    window.CryoUI.showScreen("playing");
  }

  function fail(reason) {
    state = "over";
    window.CryoUI.setText("gameOverReason", reason);
    window.CryoUI.showScreen("gameOver");
  }

  function complete() {
    state = "complete";
    window.CryoUI.saveCompletion(levelIndex);
    window.CryoUI.renderLevels(levels, start);
    var score = Math.max(0, Math.round(timeLeft * 10 + remaining * 25));
    window.CryoUI.setText("completeScore", "Score: " + score);
    window.CryoUI.showScreen(levelIndex === levels.length - 1 ? "victory" : "levelComplete");
    window.CryoAudio.victory();
  }

  function connect(from, to) {
    var objective = levelStart.sequence[player.connections.length];
    if (!objective || objective[0] !== from || objective[1] !== to) {
      window.CryoAudio.error();
      showNotice("Wrong bobbin — follow the highlighted sequence.");
      return;
    }
    if (phaseSeconds < levelStart.phaseSeconds * 0.31) {
      window.CryoAudio.error();
      showNotice("Red phase — wait for amber or cyan.");
      return;
    }
    var size = dimensions();
    var startPoint = window.CryoBobbin.point(from, size.width, size.height);
    var endPoint = window.CryoBobbin.point(to, size.width, size.height);
    if (window.CryoObstacles.blocks(obstacles, startPoint, endPoint)) {
      window.CryoAudio.error();
      showNotice("Frost fracture blocks this connection.");
      return;
    }
    var amber = phaseSeconds < levelStart.phaseSeconds * 0.62;
    remaining -= amber ? 13 : 8;
    window.CryoPlayer.connect(player, from, to);
    player.selected = null;
    window.CryoAudio.connect();
    if (remaining <= 0) fail("The thread spool was depleted.");
    else if (player.connections.length === levelStart.sequence.length) complete();
  }

  function pointerDown(event) {
    if (state !== "playing") return;
    var size = dimensions();
    var rect = canvas.getBoundingClientRect();
    var point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    pointer = { x: point.x, y: point.y, known: true };
    var bobbinIndex = -1;
    for (var index = 0; index < window.CryoBobbin.positions.length; index += 1) {
      if (window.CryoBobbin.hitTest(point, window.CryoBobbin.point(index, size.width, size.height), 34)) {
        bobbinIndex = index;
        break;
      }
    }
    if (bobbinIndex < 0) return;
    var objective = levelStart.sequence[player.connections.length];
    if (!objective) return;
    if (player.selected === objective[0] && bobbinIndex === objective[1]) connect(player.selected, bobbinIndex);
    else if (bobbinIndex === objective[0]) {
      window.CryoPlayer.select(player, bobbinIndex);
      window.CryoAudio.select();
    } else {
      window.CryoAudio.error();
    }
  }

  function pointerMove(event) {
    var rect = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, known: true };
  }

  function phase() {
    var point = (phaseSeconds % levelStart.phaseSeconds) / levelStart.phaseSeconds;
    if (point < 0.31) return { name: "RED", color: "#ff4c70" };
    if (point < 0.62) return { name: "AMBER", color: "#ffc857" };
    return { name: "CYAN", color: "#61efff" };
  }

  function drawBackground(width, height) {
    var gradient = context.createRadialGradient(width / 2, height / 2, 20, width / 2, height / 2, width * 0.7);
    gradient.addColorStop(0, "#102e43");
    gradient.addColorStop(1, "#07111f");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    context.strokeStyle = "rgba(97,239,255,.07)";
    context.lineWidth = 1;
    for (var x = 0; x < width; x += 48) {
      context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
    }
    for (var y = 0; y < height; y += 48) {
      context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
    }
  }

  function render(now) {
    var size = dimensions();
    var width = size.width;
    var height = size.height;
    drawBackground(width, height);
    var activePhase = levelStart ? phase() : { name: "CYAN", color: "#61efff" };
    context.save();
    context.textAlign = "center";
    context.fillStyle = activePhase.color;
    context.font = "bold 14px sans-serif";
    context.fillText("BARRIER PHASE: " + activePhase.name, width / 2, 95);
    context.restore();
    if (state === "playing") {
      window.CryoThread.draw(context, player.connections, player.angles, width, height, player.selected !== null && pointer.known
        ? { from: player.selected, to: pointer } : null);
      window.CryoObstacles.draw(context, obstacles, settings.reducedMotion);
      window.CryoBobbin.positions.forEach(function (_, index) {
        window.CryoBobbin.draw(context, window.CryoBobbin.point(index, width, height), index,
          player.selected === index, player.angles[index]);
      });
      window.CryoUI.updateHud(levelIndex, levelStart, player, remaining, timeLeft);
      if (notice && performance.now() < noticeUntil) window.CryoUI.setText("objective", notice);
      else notice = "";
    } else {
      context.save();
      context.fillStyle = "rgba(97,239,255,.65)";
      context.font = "bold 16px sans-serif";
      context.textAlign = "center";
      context.fillText("FROST-VALVE ARRAY", width / 2, height / 2);
      context.restore();
    }
    window.requestAnimationFrame(render);
  }

  function tick(now) {
    var delta = Math.min((now - lastTick) / 1000 || 0, 0.1);
    lastTick = now;
    if (state === "playing") {
      elapsed += delta;
      timeLeft -= delta;
      phaseSeconds += delta;
      if (timeLeft <= 0) fail("The chamber timer expired.");
      else {
        var size = dimensions();
        window.CryoObstacles.update(obstacles, settings.reducedMotion ? 0 : elapsed, size.width, size.height);
      }
    }
    window.requestAnimationFrame(tick);
  }

  function keyDown(event) {
    if (event.key === "Escape" && state === "paused") {
      window.CryoGame.resume();
      return;
    }
    if (event.key === "Enter" && state === "complete") {
      window.CryoGame.startNext();
      return;
    }
    if (state !== "playing") return;
    if (event.code === "Space") {
      event.preventDefault();
      var objective = levelStart.sequence[player.connections.length];
      if (objective && player.selected === objective[0]) connect(objective[0], objective[1]);
    } else if (event.key.toLowerCase() === "a" || event.key.toLowerCase() === "d") {
      window.CryoPlayer.rotate(player, event.key.toLowerCase() === "a" ? -1 : 1);
    } else if (event.key === "Escape") {
      state = "paused";
      window.CryoUI.showScreen("pauseMenu");
    } else if (event.key.toLowerCase() === "r") {
      start(levelIndex);
    }
  }

  window.CryoGame = {
    start: start,
    resume: function () {
      if (state === "paused") {
        state = "playing";
        window.CryoUI.showScreen("playing");
      }
    },
    pause: function () {
      if (state === "playing") {
        state = "paused";
        window.CryoUI.showScreen("pauseMenu");
      }
    },
    retry: function () { start(levelIndex); },
    toggleSetting: function (key) {
      settings[key] = !settings[key];
      window.CryoUI.saveSettings(settings);
      window.CryoAudio.setMuted(settings.muted);
      return settings[key];
    },
    getSetting: function (key) { return Boolean(settings[key]); },
    pointerDown: pointerDown,
    keyDown: keyDown,
    startNext: function () {
      if (levelIndex < levels.length - 1) start(levelIndex + 1);
      else start(0);
    }
  };

  window.addEventListener("resize", resize);
  window.addEventListener("keydown", keyDown);
  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  resize();
  window.CryoAudio.setMuted(settings.muted);
  window.CryoUI.renderLevels(levels, start);
  window.requestAnimationFrame(render);
  window.requestAnimationFrame(tick);
})();
