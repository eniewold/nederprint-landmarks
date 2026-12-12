// Pand bij Zuidelijke Singel (240793) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240793",
  origin: [121892.51,491187.32],
  groundHeight: 44.544,
  groundSamplePoints: [[2.546,-0.71],[2.647,-0.345]],
  groundNapM: 1.554,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.442,-0.372,-0.55],
      [-1.039,1.085,-0.55],
      [1.448,0.397,-0.55],
      [1.043,-1.065,-0.55],
      [-1.039,1.085,2.554],
      [-1.442,-0.372,2.536],
      [1.448,0.397,2.517],
      [1.043,-1.065,2.499],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.126,-0.46],[0.727,-0.977]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240793-amsterdam",
  name: "Pand bij Zuidelijke Singel (240793)",
  description: "De gevel aan de waterzijde is circa 1,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01428/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
