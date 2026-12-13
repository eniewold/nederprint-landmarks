// Buiten Dommersstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176646",
  origin: [120909.18,488523.5],
  groundHeight: 44.988,
  groundSamplePoints: [[-5.027,4.51],[-5.784,3.669],[-4.27,5.351],[-5.808,5.213]],
  groundNapM: 1.998,
  parts: [
  {
    vertices: [
      [-2.51,5.292,-0.55],
      [6.539,-3.287,-0.55],
      [5.439,-4.347,-0.55],
      [3.618,-2.638,-0.55],
      [1.709,-4.678,-0.55],
      [0.64,-3.824,-0.55],
      [-5.537,1.928,-0.55],
      [0.64,-3.824,9.345],
      [1.709,-4.678,9.34],
      [3.618,-2.638,9.389],
      [6.539,-3.287,9.402],
      [-2.51,5.292,9.47],
      [-5.537,1.928,9.39],
      [5.439,-4.347,9.375],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,0],
      [1,3,0],
      [3,5,0],
      [8,5,4],
      [5,8,7],
      [3,9,8],
      [8,4,3],
      [0,11,10],
      [10,1,0],
      [7,6,5],
      [6,7,12],
      [13,3,2],
      [3,13,9],
      [13,2,1],
      [1,10,13],
      [12,0,6],
      [0,12,11],
      [13,10,9],
      [7,8,9],
      [11,12,7],
      [11,9,10],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.51,5.289],[-5.538,1.925]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.91,0.72],[4.1,5.91,0.65],[6.92,8.73,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-9-amsterdam",
  name: "Buiten Dommersstraat 9 (Amsterdam)",
  description: "Buiten Dommersstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
