import { makeModel, parameter as p, g } from "../../simulation/model";
export default makeModel(
  3,
  [p("h", "height", 0.5, 8, 0.1, 6, "m")],
  (s, _p, dt) => {
    if (s.y + s.v * dt - 0.5 * g * dt * dt <= 0) {
      s.y = 0;
      s.v = 0;
      s.ended = true;
    } else {
      s.y += s.v * dt - 0.5 * g * dt * dt;
      s.v -= g * dt;
    }
  },
  (s) => {
    s.x = 6;
    s.v = 0;
  },
);
