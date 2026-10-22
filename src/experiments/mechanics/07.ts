import { makeModel, parameter as p, collision } from "../../simulation/model";
const mode = {
  ...p("mode", "collision", 0, 1, 1, 0),
  options: ["elastic", "inelastic"] as const,
};
export default makeModel(
  7,
  [
    p("x", "initialPosition", 1, 8, 0.1, 4, "m"),
    p("x2", "x2", 10, 18, 0.1, 13, "m"),
    p("m", "mass", 0.5, 8, 0.1, 2, "kg"),
    p("m2", "m2", 0.5, 8, 0.1, 2, "kg"),
    p("v", "initialVelocity", -4, 4, 0.1, 2, "m/s"),
    p("v2", "v2", -4, 4, 0.1, -1, "m/s"),
    { ...mode, options: [...mode.options] },
  ],
  (s, p, dt) => {
    const gap = s.x2 - s.x - 1.2,
      closing = s.v - s.v2;
    let h = dt;
    if (!s.joined && closing > 0 && gap <= closing * dt) {
      h = Math.max(0, gap / closing);
      s.x += s.v * h;
      s.x2 += s.v2 * h;
      [s.v, s.v2] = collision(p.m, p.m2, s.v, s.v2, p.mode === 0);
      s.joined = p.mode === 1;
      s.x += s.v * (dt - h);
      s.x2 = s.joined ? s.x + 1.2 : s.x2 + s.v2 * (dt - h);
    } else {
      s.x += s.v * dt;
      s.x2 = s.joined ? s.x + 1.2 : s.x2 + s.v2 * dt;
    }
    if (s.x < 0.6 || s.x2 > 19.4 || s.x2 < 0.6 || s.x > 19.4) s.ended = true;
  },
);
