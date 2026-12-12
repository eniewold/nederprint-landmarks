// Pand bij Zuidelijke Singel (240825) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240825",
  origin: [121867.85,491098.19],
  groundHeight: 44.718,
  groundSamplePoints: [[2.591,-0.694],[2.688,-0.329]],
  groundNapM: 1.728,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.478,-0.374,-0.55],
      [-1.09,1.086,-0.55],
      [1.481,0.399,-0.55],
      [1.093,-1.06,-0.55],
      [-1.09,1.086,2.783],
      [-1.478,-0.374,2.43],
      [1.481,0.399,2.618],
      [1.093,-1.06,2.265],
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
    line: [[1.128,0.493],[-0.737,0.992]],
    margin: 0.15,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-240825-amsterdam",
  name: "Pand bij Zuidelijke Singel (240825)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01409/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
