(function () {
  "use strict";

  function readProgress() {
    try {
      var saved = JSON.parse(window.localStorage.getItem("cryo-bobbin-progress") || "[]");
      return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
    } catch (error) {
      return [];
    }
  }

  window.CryoStorage = {
    progress: readProgress,
    completeLevel: function (levelIndex) {
      var completed = readProgress();
      if (completed.indexOf(levelIndex) === -1) completed.push(levelIndex);
      try {
        window.localStorage.setItem("cryo-bobbin-progress", JSON.stringify(completed));
        return true;
      } catch (error) {
        return false;
      }
    },
    settings: function () {
      try {
        var saved = JSON.parse(window.localStorage.getItem("cryo-bobbin-settings") || "{}");
        return {
          muted: saved.muted === true,
          reducedMotion: saved.reducedMotion === true
        };
      } catch (error) {
        return { muted: false, reducedMotion: false };
      }
    },
    saveSettings: function (settings) {
      try {
        window.localStorage.setItem("cryo-bobbin-settings", JSON.stringify(settings));
        return true;
      } catch (error) {
        return false;
      }
    }
  };
})();
