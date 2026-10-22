import { makeModel, parameter as p, g } from "../../simulation/model";
export default makeModel(
  4,
  [
    p("x", "initialPosition", 1, 6, 0.1, 2, "m"),
    p("h", "height", 0, 5, 0.1, 0, "m"),
    p("angle", "angle", 5, 85, 1, 45, "°"),
    p("v", "initialVelocity", 2, 12, 0.1, 9, "m/s"),
  ],
  (s, _p, dt) => {
    let h = dt;
    const hit = (s.vy + Math.sqrt(s.vy * s.vy + 2 * g * s.y)) / g;
    if (hit <= dt) {
      h = hit;
      s.ended = true;
    }
    s.x += s.v * h;
    s.y = Math.max(0, s.y + s.vy * h - 0.5 * g * h * h);
    s.vy -= g * h;
    if (s.x >= 20) s.ended = true;
  },
  (s, p) => {
    s.v = p.v * Math.cos(s.theta);
    s.vy = p.v * Math.sin(s.theta);
    s.y = p.h;
  },
);
