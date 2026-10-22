import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  14,
  [
    p("angle", "angle", -30, 45, 1, 8, "°", true),
    p("flow", "speed", 1, 20, 0.5, 8, "m/s", true),
  ],
  () => {},
  (s) => {
    s.x = 10;
    s.y = 5;
  },
);
