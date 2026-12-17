(function () {
  "use strict";

  window.CryoThread = {
    draw: function (context, connections, bobbins, width, height, preview) {
      context.save();
      context.lineWidth = 4;
      context.lineCap = "round";
      context.shadowBlur = 12;
      context.shadowColor = "#61efff";
      context.strokeStyle = "#61efff";
      connections.forEach(function (connection) {
        var from = window.CryoBobbin.point(connection[0], width, height);
        var to = window.CryoBobbin.point(connection[1], width, height);
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(to.x, to.y);
        context.stroke();
      });
      if (preview) {
        var from = window.CryoBobbin.point(preview.from, width, height);
        context.setLineDash([6, 8]);
        context.globalAlpha = 0.65;
        context.beginPath();
        context.moveTo(from.x, from.y);
        context.lineTo(preview.to.x, preview.to.y);
        context.stroke();
      }
      context.restore();
    }
  };
})();
