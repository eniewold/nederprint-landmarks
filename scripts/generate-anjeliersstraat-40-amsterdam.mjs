// Anjeliersstraat 40 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173404",
  origin: [120784.91,487926.38],
  groundHeight: 43.543,
  groundSamplePoints: [[-2.021,6.012],[-0.791,6.437],[-3.251,5.587],[-2.364,7.004]],
  groundNapM: 0.553,
  parts: [
  {
    vertices: [
      [3.959,-3.626,-0.55],
      [-1.1,-4.907,-0.55],
      [-4.04,3.899,-0.55],
      [0.88,5.599,-0.55],
      [-2.085,-1.958,-0.55],
      [-2.531,-0.622,-0.55],
      [0.88,5.599,8.401],
      [-4.04,3.899,8.452],
      [-2.531,-0.622,10.88],
      [-2.531,-0.622,8.474],
      [-2.085,-1.958,8.481],
      [-2.085,-1.958,10.859],
      [3.959,-3.626,8.446],
      [-1.1,-4.907,8.495],
      [0.041,-1.349,8.46],
      [0.041,-1.349,10.899],
      [-0.498,-0.121,8.455],
      [-0.498,-0.121,10.917],
    ],
    faces: [
      [5,0,4],
      [0,1,4],
      [3,5,2],
      [0,5,3],
      [2,7,6],
      [6,3,2],
      [9,5,4],
      [9,11,8],
      [10,9,4],
      [11,9,10],
      [7,2,5],
      [5,9,7],
      [3,6,0],
      [12,0,6],
      [10,4,1],
      [1,13,10],
      [12,1,0],
      [1,12,13],
      [11,10,14],
      [14,15,11],
      [16,17,15],
      [15,14,16],
      [9,8,16],
      [17,16,8],
      [6,7,16],
      [10,13,14],
      [9,16,7],
      [12,14,13],
      [6,16,12],
      [14,12,16],
      [11,15,17],
      [17,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.88,5.586],[-4.04,3.886]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.565],[3.77,5.25,0.565],[6.26,7.73,0.565]],
    depth: 0.41,
    arch: 0,
    crown: 8.37,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-40-amsterdam",
  name: "Anjeliersstraat 40 (Amsterdam)",
  description: "Anjeliersstraat 40 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
