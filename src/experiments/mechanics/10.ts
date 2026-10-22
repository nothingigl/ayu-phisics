import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  10,
  [
    p("extension", "displacement", -3, 3, 0.1, 2, "m"),
    p("m", "mass", 0.5, 10, 0.1, 2, "kg"),
    p("k", "stiffness", 1, 50, 0.5, 8, "N/m"),
  ],
  (s, p, dt) => {
    const t = s.t + dt,
      w = Math.sqrt(p.k / p.m);
    s.x = 10 + p.extension * Math.cos(w * t);
    s.v = -p.extension * w * Math.sin(w * t);
  },
  (s, p) => {
    s.x = 10 + p.extension;
    s.y = 4;
    s.v = 0;
  },
);
