import { createAirflow, advanceAirflow } from "../../simulation/airflow";
﻿import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  13,
  [
    {
      ...p("shape", "shape", 0, 3, 1, 0, "", true),
      options: ["circle", "plate", "drop", "car"],
    },
    p("x", "position", 5, 14, 0.1, 9, "m", true),
    p("h", "height", 3, 7, 0.1, 5, "m", true),
    p("angle", "angle", -60, 60, 1, 0, "°", true),
    p("flow", "speed", 1, 20, 0.5, 8, "m/s", true),
  ],
  (s, p, dt) => advanceAirflow(s, p, dt, 13),
  (s, p) => {
    s.x = p.x;
    s.y = p.h;
    s.airflow = createAirflow(13, p);
  },
);
