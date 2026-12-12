// Pand bij Zuidelijke Singel (240859) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240859",
  origin: [121829.81,490960.29],
  groundHeight: 44.697,
  groundSamplePoints: [[2.583,-0.721],[2.685,-0.358]],
  groundNapM: 1.707,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.487,0.384,-0.55],
      [1.08,-1.068,-0.55],
      [-1.474,-0.365,-0.55],
      [-1.073,1.091,-0.55],
      [1.08,-1.068,2.35],
      [1.487,0.384,2.637],
      [-1.073,1.091,2.717],
      [-1.474,-0.365,2.43],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.127,-0.46],[0.733,-0.973]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240859-amsterdam",
  name: "Pand bij Zuidelijke Singel (240859)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01381/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
