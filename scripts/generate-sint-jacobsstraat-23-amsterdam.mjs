// Sint Jacobsstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180282",
  origin: [121457.79,487739.71],
  groundHeight: 43.835,
  groundSamplePoints: [[0.695,8.083],[-0.381,8.172],[1.771,7.994],[0.782,9.13]],
  groundNapM: 0.845,
  parts: [
  {
    vertices: [
      [-2.734,-6.665,-0.55],
      [-1.56,6.819,-0.55],
      [-1.567,6.901,-0.55],
      [2.736,6.544,-0.55],
      [1.565,-6.834,-0.55],
      [1.766,-4.545,-0.55],
      [-2.598,-5.101,-0.55],
      [1.303,6.663,-0.55],
      [-1.56,6.819,10.433],
      [-2.598,-5.101,3.795],
      [-2.598,-5.101,10.481],
      [0.041,-4.764,3.832],
      [0.041,-4.764,10.868],
      [-2.734,-6.665,3.749],
      [1.565,-6.834,3.787],
      [1.303,6.663,10.861],
      [-1.567,6.901,10.43],
      [1.766,-4.545,10.243],
      [1.766,-4.545,3.855],
      [2.736,6.544,10.33],
    ],
    faces: [
      [1,2,7],
      [7,3,5],
      [6,4,0],
      [5,6,1],
      [1,7,5],
      [4,6,5],
      [9,1,6],
      [9,10,8],
      [1,9,8],
      [10,9,11],
      [11,12,10],
      [13,0,4],
      [4,14,13],
      [2,16,7],
      [15,7,16],
      [16,2,1],
      [1,8,16],
      [13,6,0],
      [6,13,9],
      [3,19,18],
      [18,5,3],
      [17,18,19],
      [7,15,19],
      [19,3,7],
      [5,18,14],
      [14,4,5],
      [17,11,18],
      [11,17,12],
      [12,15,8],
      [8,10,12],
      [16,8,15],
      [13,14,11],
      [11,9,13],
      [18,11,14],
      [19,15,17],
      [12,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.736,6.56],[-1.568,6.916]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.8,0.72],[4.88,6.91,0.58],[7.81,9.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-jacobsstraat-23-amsterdam",
  name: "Sint Jacobsstraat 23 (Amsterdam)",
  description: "Sint Jacobsstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02525/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005013?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
