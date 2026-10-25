import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  5,
  [
    p("x", "initialPosition", 1, 17, 0.1, 4, "m"),
    p("v", "initialVelocity", -5, 5, 0.1, 0, "m/s"),
    p("m", "mass", 0.5, 10, 0.1, 2, "kg"),
    p("f", "force", -10, 10, 0.1, 3, "N", true),
  ],
  (s, p, dt) => {
    const a = p.f / p.m;
    s.x += s.v * dt + 0.5 * a * dt * dt;
    s.v += a * dt;
    if (s.x <= 0.5 || s.x >= 19.5) s.ended = true;
  },
);
