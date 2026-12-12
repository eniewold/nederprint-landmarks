// Pand bij Boerenwetering (196067) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012196067",
  origin: [120860.81,484250.39],
  groundHeight: 43.697,
  groundSamplePoints: [[-3.96,0.371],[-3.898,1.038],[-4.022,-0.296],[-5.005,0.468]],
  groundNapM: 0.707,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.486,-1.567,-0.55],
      [-2.742,-1.082,-0.55],
      [-2.496,1.586,-0.55],
      [2.732,1.101,-0.55],
      [-2.742,-1.082,2.268],
      [2.486,-1.567,2.28],
      [2.732,1.101,2.518],
      [-2.496,1.586,2.506],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.344,1.137],[-2.108,1.55]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.81,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-196067-amsterdam",
  name: "Pand bij Boerenwetering (196067)",
  description: "De gevel aan de waterzijde is circa 4,47 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001967/pano_0000_000052/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
