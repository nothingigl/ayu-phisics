export type IconName = "magnetism" | "electricity" | "optics" | "sun" | "moon" | "menu" | "close" | "mechanics" | "hydro" | "aero" | "robotics" | "digital" | "energy" | "applied" | "search" | "favorite";
const paths: Record<IconName, string> = {
 magnetism:"M4 4h5v8a3 3 0 0 0 6 0V4h5v8a8 8 0 0 1-16 0V4Zm0 4h5m6 0h5",
 electricity:"M13 2 4 14h7l-1 8 10-13h-7l1-7Z",
 optics:"M12 3C4 8 4 16 12 21c8-5 8-13 0-18ZM2 12h20",
 sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
 moon: "M20.5 13.2A8.5 8.5 0 0 1 10.8 3 8.5 8.5 0 1 0 20.5 13.2Z",
  favorite: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M6 18 18 6",
  mechanics: "M3 18h18M5 15V8h9v7H5Zm1 0v3m7-3v3m3-10h5m-3-3 3 3-3 3",
  hydro: "M3 7h5l3 3h2l3-3h5M3 17h5l3-3h2l3 3h5M3 12h18",
  aero: "M3 6c8 0 8 5 18 5M3 12c8 0 8 4 18 4M3 18h18",
  robotics: "M7 8h10v11H7V8Zm5-4v4m-9 3h4m10 0h4M9 12h.01M15 12h.01M10 16h4M9 19v2m6-2v2",
  digital: "M3 4h18v13H3V4Zm5 17h8m-4-4v4M7 8l3 3-3 3m6 0h4",
  energy: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  applied: "m12 3 9 18H3L12 3Zm0 6v6m0 3h.01",
  search: "M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5",
};
export function Icon({ name }: { name: IconName }) {
  return <svg className="line-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
