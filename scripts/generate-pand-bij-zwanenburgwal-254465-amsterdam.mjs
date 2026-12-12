// Pand bij Zwanenburgwal (254465) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254465",
  origin: [121822.92,486867.3],
  groundHeight: 43.925,
  groundSamplePoints: [[1.826,3.982],[2.425,3.571]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [-2.872,-1.642,-0.55],
      [0.464,3.268,-0.55],
      [2.86,1.623,-0.55],
      [-0.45,-3.293,-0.55],
      [0.464,3.268,3.197],
      [-2.872,-1.642,3.206],
      [2.86,1.623,3.197],
      [-0.45,-3.293,3.206],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [5,0,3],
      [3,7,5],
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
    line: [[0.463,3.28],[-2.873,-1.63]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.52,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zwanenburgwal-254465-amsterdam",
  name: "Pand bij Zwanenburgwal (254465)",
  description: "De gevel aan de waterzijde is circa 5,94 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000776/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
