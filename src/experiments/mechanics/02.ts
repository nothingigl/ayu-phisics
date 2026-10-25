import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  2,
  [
    p("x", "initialPosition", 1, 17, 0.1, 3, "m"),
    p("v", "initialVelocity", -5, 5, 0.1, 2, "m/s"),
    p("a", "acceleration", -3, 3, 0.1, 0.6, "m/s²", true),
  ],
  (s, p, dt) => {
    s.x += s.v * dt + 0.5 * p.a * dt * dt;
    s.v += p.a * dt;
    if (s.x < 0.5 || s.x > 19.5) {
      s.x = Math.max(0.5, Math.min(19.5, s.x));
      s.ended = true;
    }
  },
);
