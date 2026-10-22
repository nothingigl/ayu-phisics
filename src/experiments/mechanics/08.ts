import {
  makeModel,
  parameter as p,
  arc,
  trackHeight,
  energyStep,
} from "../../simulation/model";
export default makeModel(
  8,
  [
    p("x", "initialPosition", 3, 17, 0.1, 4, "m"),
    p("m", "mass", 0.5, 10, 0.1, 2, "kg"),
  ],
  (s, _p, dt) => energyStep(s, dt),
  (s, p) => {
    s.x = p.x;
    s.q = arc(s.x);
    s.y = trackHeight(s.x);
    s.u = 0;
    s.v = 0;
  },
);
