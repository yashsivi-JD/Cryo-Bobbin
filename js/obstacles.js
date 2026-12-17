(function () {
  "use strict";

  function create(count, width, height) {
    var obstacles = [];
    for (var index = 0; index < count; index += 1) {
      obstacles.push({
        x: width * (0.32 + index * 0.12),
        y: height * (index % 2 ? 0.48 : 0.54),
        radius: 11,
        phase: index * 1.7,
        speed: 0.7 + index * 0.13
      });
    }
    return obstacles;
  }

  window.CryoObstacles = {
    create: create,
    update: function (obstacles, elapsed, width, height) {
      obstacles.forEach(function (obstacle) {
        obstacle.x = width * (0.5 + Math.sin(elapsed * obstacle.speed + obstacle.phase) * 0.23);
        obstacle.y = height * (0.5 + Math.cos(elapsed * obstacle.speed * 0.8 + obstacle.phase) * 0.15);
      });
    },
    blocks: function (obstacles, from, to) {
      return obstacles.some(function (obstacle) {
        return window.CryoCollision.segmentHitsCircle(from, to, obstacle);
      });
    },
    draw: function (context, obstacles, reducedMotion) {
      obstacles.forEach(function (obstacle) {
        context.save();
        context.fillStyle = "rgba(151, 244, 255, .72)";
        context.shadowBlur = reducedMotion ? 0 : 15;
        context.shadowColor = "#61efff";
        context.beginPath();
        context.moveTo(obstacle.x, obstacle.y - obstacle.radius);
        context.lineTo(obstacle.x + obstacle.radius, obstacle.y);
        context.lineTo(obstacle.x, obstacle.y + obstacle.radius);
        context.lineTo(obstacle.x - obstacle.radius, obstacle.y);
        context.closePath();
        context.fill();
        context.restore();
      });
    }
  };
})();
