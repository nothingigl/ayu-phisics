import {
  makeModel,
  parameter as p,
  frictionAcceleration,
} from "../../simulation/model";
export default makeModel(
  6,
  [
    p("angle", "angle", 5, 30, 1, 22, "°"),
    p("x", "initialPosition", 1, 10, 0.1, 3, "m"),
    p("mu", "friction", 0, 1, 0.01, 0.35),
    p("m", "mass", 0.5, 10, 0.1, 2, "kg"),
  ],
  (s, p, dt) => {
    const a = frictionAcceleration(s.v, (p.angle * Math.PI) / 180, p.mu, dt);
    s.x += s.v * dt + 0.5 * a * dt * dt;
    s.v += a * dt;
    s.y = 7 - (s.x - 2) * Math.tan((p.angle * Math.PI) / 180);
    if (s.x >= 14 || s.y <= 0) s.ended = true;
  },
  (s, p) => {
    s.x = p.x + 2;
    s.y = 7 - p.x * Math.tan(s.theta);
    s.v = 0;
  },
);
