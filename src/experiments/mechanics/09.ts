import {
  makeModel,
  parameter as p,
  pendulumStep,
} from "../../simulation/model";
export default makeModel(
  9,
  [
    p("angle", "angle", -85, 85, 1, 35, "°"),
    p("L", "length", 1, 5, 0.1, 3, "m"),
    p("m", "mass", 0.5, 5, 0.1, 1, "kg"),
  ],
  (s, p, dt) => {
    pendulumStep(s, p.L, dt);
    s.x = 10 + p.L * Math.sin(s.theta);
    s.y = 8 - p.L * Math.cos(s.theta);
    s.v = p.L * s.omega;
  },
  (s, p) => {
    s.x = 10 + p.L * Math.sin(s.theta);
    s.y = 8 - p.L * Math.cos(s.theta);
  },
);
