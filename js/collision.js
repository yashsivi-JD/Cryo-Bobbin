(function () {
  "use strict";

  function pointSegmentDistance(point, start, end) {
    var dx = end.x - start.x;
    var dy = end.y - start.y;
    var lengthSquared = dx * dx + dy * dy;
    if (!lengthSquared) return Math.hypot(point.x - start.x, point.y - start.y);
    var t = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared));
    return Math.hypot(point.x - (start.x + t * dx), point.y - (start.y + t * dy));
  }

  window.CryoCollision = {
    segmentHitsCircle: function (start, end, circle) {
      return pointSegmentDistance(circle, start, end) <= circle.radius;
    },
    pointSegmentDistance: pointSegmentDistance
  };
})();
