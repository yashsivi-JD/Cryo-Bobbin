(function () {
  "use strict";

  var context = null;
  var muted = false;

  function tone(frequency, duration, type) {
    if (muted) return;
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    context = context || new AudioContext();
    if (context.state === "suspended") context.resume();
    var oscillator = context.createOscillator();
    var gain = context.createGain();
    oscillator.type = type || "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration);
  }

  window.CryoAudio = {
    setMuted: function (value) { muted = value; },
    select: function () { tone(460, 0.07); },
    connect: function () { tone(720, 0.12); },
    error: function () { tone(160, 0.18, "triangle"); },
    victory: function () {
      tone(523, 0.16);
      window.setTimeout(function () { tone(659, 0.16); }, 140);
      window.setTimeout(function () { tone(784, 0.3); }, 280);
    }
  };
})();
