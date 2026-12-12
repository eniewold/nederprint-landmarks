// Pand bij Zuidelijke Singel (240857) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240857",
  origin: [121842.68,491006.63],
  groundHeight: 44.631,
  groundSamplePoints: [[2.573,-0.71],[2.674,-0.347]],
  groundNapM: 1.641,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.475,0.394,-0.55],
      [1.07,-1.061,-0.55],
      [-1.48,-0.368,-0.55],
      [-1.081,1.092,-0.55],
      [1.07,-1.061,2.446],
      [1.475,0.394,2.452],
      [-1.081,1.092,2.522],
      [-1.48,-0.368,2.515],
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
    line: [[1.128,0.489],[-0.734,0.997]],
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
  slug: "pand-bij-zuidelijke-singel-240857-amsterdam",
  name: "Pand bij Zuidelijke Singel (240857)",
  description: "De gevel aan de waterzijde is circa 1,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01390/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
