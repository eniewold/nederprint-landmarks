// Pand bij Zwanenburgwal (254467) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254467",
  origin: [121814.3,486854.57],
  groundHeight: 43.923,
  groundSamplePoints: [[1.821,3.99],[2.423,3.576]],
  groundNapM: 0.933,
  parts: [
  {
    vertices: [
      [-2.873,-1.641,-0.55],
      [0.456,3.278,-0.55],
      [2.864,1.624,-0.55],
      [-0.449,-3.294,-0.55],
      [0.456,3.278,3.184],
      [-2.873,-1.641,3.18],
      [2.864,1.624,3.186],
      [-0.449,-3.294,3.181],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.455,3.29],[-2.874,-1.629]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.5,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254467-amsterdam",
  name: "Pand bij Zwanenburgwal (254467)",
  description: "De gevel aan de waterzijde is circa 5,94 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000775/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
