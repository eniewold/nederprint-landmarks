// Pand bij Zuidelijke Singel (240796) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240796",
  origin: [121877.48,491132.87],
  groundHeight: 44.637,
  groundSamplePoints: [[2.587,-0.686],[2.683,-0.32]],
  groundNapM: 1.647,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.476,-0.381,-0.55],
      [-1.09,1.081,-0.55],
      [1.474,0.404,-0.55],
      [1.09,-1.056,-0.55],
      [-1.09,1.081,2.899],
      [-1.476,-0.381,2.508],
      [1.474,0.404,2.743],
      [1.09,-1.056,2.353],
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
    line: [[-1.126,-0.473],[0.74,-0.964]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.87,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240796-amsterdam",
  name: "Pand bij Zuidelijke Singel (240796)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01417/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
