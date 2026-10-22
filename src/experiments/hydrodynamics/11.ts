import { makeModel, parameter as p } from "../../simulation/model";
export default makeModel(
  11,
  [
    p("r", "throat", 0.55, 1.8, 0.05, 1, "m", true),
    p("flow", "inlet", 0.2, 3, 0.1, 1, "m/s", true),
    {
      ...p("fluid", "fluid", 0, 2, 1, 0, "", true),
      options: ["water", "oil", "glycerin"],
    },
  ],
  () => {},
);
