(function () {
  "use strict";

  var positions = [
    [0.26, 0.30], [0.50, 0.22], [0.74, 0.30],
    [0.26, 0.70], [0.50, 0.78], [0.74, 0.70]
  ];

  window.CryoBobbin = {
    positions: positions,
    point: function (index, width, height) {
      return { x: positions[index][0] * width, y: positions[index][1] * height };
    },
    draw: function (context, point, index, selected, angle) {
      var radius = 23;
      context.save();
      context.translate(point.x, point.y);
      context.rotate(angle || 0);
      context.shadowBlur = selected ? 22 : 10;
      context.shadowColor = selected ? "#61efff" : "#1c8299";
      context.fillStyle = selected ? "#174858" : "#0d2939";
      context.strokeStyle = selected ? "#a4f8ff" : "#58b9ce";
      context.lineWidth = selected ? 3 : 2;
      context.beginPath();
      context.arc(0, 0, radius, 0, Math.PI * 2);
      context.fill();
      context.stroke();
      context.shadowBlur = 0;
      context.strokeStyle = "#b9faff";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(-12, 0);
      context.lineTo(12, 0);
      context.moveTo(0, -12);
      context.lineTo(0, 12);
      context.stroke();
      context.fillStyle = "#dffcff";
      context.font = "bold 12px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(String(index + 1), 0, radius + 13);
      context.restore();
    },
    hitTest: function (point, target, radius) {
      return Math.hypot(point.x - target.x, point.y - target.y) <= radius;
    }
  };
})();
