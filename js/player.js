(function () {
  "use strict";

  window.CryoPlayer = {
    create: function () {
      return { selected: null, angles: [0, 0, 0, 0, 0, 0], connections: [] };
    },
    select: function (player, index) {
      player.selected = index;
    },
    rotate: function (player, direction) {
      if (player.selected === null) return;
      player.angles[player.selected] += direction * Math.PI / 8;
    },
    connect: function (player, from, to) {
      player.connections.push([from, to]);
    },
    reset: function (player) {
      player.selected = null;
      player.angles.fill(0);
      player.connections.length = 0;
    }
  };
})();
