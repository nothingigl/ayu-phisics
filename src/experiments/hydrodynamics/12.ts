import { makeModel, parameter as p, g } from "../../simulation/model";
export default makeModel(
  12,
  [
    p("level", "level", 1, 8, 0.1, 7, "m"),
    p("hole", "hole", 0.5, 7.5, 0.1, 2, "m", true),
    p("r", "aperture", 0.04, 0.2, 0.01, 0.12, "m", true),
    {
      ...p("fluid", "fluid", 0, 2, 1, 0, "", true),
      options: ["water", "oil", "glycerin"],
    },
  ],
  (s, p, dt) => {
    const h = Math.max(0, s.level - p.hole);
    if (h > 0) {
      const root = Math.max(
        0,
        Math.sqrt(h) -
          (Math.PI * p.r * p.r * Math.sqrt(2 * g) * dt) / (2 * 1.5),
      );
      s.level = p.hole + root * root;
    }
    s.v = Math.sqrt(2 * g * Math.max(0, s.level - p.hole));
  },
  (s, p) => {
    s.level = p.level;
    s.v = Math.sqrt(2 * g * Math.max(0, p.level - p.hole));
  },
);
