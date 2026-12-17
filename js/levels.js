(function () {
  "use strict";

  window.CryoLevels = [
    {
      name: "FROZEN AWAKENING",
      difficulty: "EASY",
      seconds: 120,
      thread: 100,
      phaseSeconds: 9,
      fractures: 0,
      sequence: [[0, 1], [1, 2], [2, 4], [4, 5]]
    },
    {
      name: "COLOR CODE CHAMBER",
      difficulty: "EASY - MEDIUM",
      seconds: 105,
      thread: 92,
      phaseSeconds: 7,
      fractures: 1,
      sequence: [[0, 2], [2, 3], [3, 5], [5, 4], [4, 1]]
    },
    {
      name: "FRACTURE ZONE",
      difficulty: "MEDIUM",
      seconds: 95,
      thread: 86,
      phaseSeconds: 6,
      fractures: 2,
      sequence: [[1, 0], [0, 3], [3, 2], [2, 5], [5, 4], [4, 1]]
    },
    {
      name: "PRESSURE OVERLOAD",
      difficulty: "HARD",
      seconds: 85,
      thread: 82,
      phaseSeconds: 5,
      fractures: 3,
      sequence: [[0, 4], [4, 2], [2, 1], [1, 5], [5, 3], [3, 0], [0, 2]]
    },
    {
      name: "CRYO CORE FINALE",
      difficulty: "VERY HARD",
      seconds: 75,
      thread: 78,
      phaseSeconds: 4,
      fractures: 4,
      sequence: [[0, 3], [3, 1], [1, 4], [4, 2], [2, 5], [5, 0], [0, 2], [2, 4]]
    }
  ];
})();
