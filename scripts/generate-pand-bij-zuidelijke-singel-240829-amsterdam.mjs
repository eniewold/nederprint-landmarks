// Pand bij Zuidelijke Singel (240829) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240829",
  origin: [121849.72,491032.07],
  groundHeight: 44.684,
  groundSamplePoints: [[2.594,-0.696],[2.691,-0.331]],
  groundNapM: 1.694,
  sourceNote: " Laag bijgebouw met een vereenvoudigde toegang.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.475,-0.377,-0.55],
      [-1.087,1.083,-0.55],
      [1.484,0.397,-0.55],
      [1.096,-1.062,-0.55],
      [-1.087,1.083,2.471],
      [-1.475,-0.377,2.453],
      [1.484,0.397,2.376],
      [1.096,-1.062,2.358],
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
    line: [[-1.087,1.068],[-1.476,-0.392]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.76]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240829-amsterdam",
  name: "Pand bij Zuidelijke Singel (240829)",
  description: "De gevel aan de waterzijde is circa 1,51 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01396/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
