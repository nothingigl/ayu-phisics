export const loadModel = (id: number) => {
  const files = import.meta.glob<{
    default: import("../simulation/model").Model;
  }>("./mechanics/*.ts");
  const hydro = import.meta.glob<{
    default: import("../simulation/model").Model;
  }>("./hydrodynamics/*.ts");
  const aero = import.meta.glob<{
    default: import("../simulation/model").Model;
  }>("./aerodynamics/*.ts");
  const path = `./${id <= 10 ? "mechanics" : id <= 12 ? "hydrodynamics" : "aerodynamics"}/${String(id).padStart(2, "0")}.ts`;
  const load = { ...files, ...hydro, ...aero }[path];
  if (!load) throw new Error("Unknown experiment");
  return load().then((x) => x.default);
};
