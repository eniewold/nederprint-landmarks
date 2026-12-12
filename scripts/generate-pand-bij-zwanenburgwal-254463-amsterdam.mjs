// Pand bij Zwanenburgwal (254463) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254463",
  origin: [121831.33,486879.69],
  groundHeight: 43.938,
  groundSamplePoints: [[1.827,3.974],[2.427,3.564]],
  groundNapM: 0.948,
  parts: [
  {
    vertices: [
      [-2.869,-1.652,-0.55],
      [0.467,3.257,-0.55],
      [2.868,1.616,-0.55],
      [-0.453,-3.286,-0.55],
      [0.467,3.257,3.142],
      [-2.869,-1.652,3.195],
      [2.868,1.616,3.124],
      [-0.453,-3.286,3.177],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.465,3.269],[-2.871,-1.639]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254463-amsterdam",
  name: "Pand bij Zwanenburgwal (254463)",
  description: "De gevel aan de waterzijde is circa 5,93 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000778/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
