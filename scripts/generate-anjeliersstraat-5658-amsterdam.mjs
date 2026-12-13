// Anjeliersstraat 56–58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174316",
  origin: [120737.45,487910.85],
  groundHeight: 43.563,
  groundSamplePoints: [[2.421,-6.901],[-1.376,-8.231],[6.218,-5.57],[2.769,-7.891]],
  groundNapM: 0.573,
  parts: [
  {
    vertices: [
      [-5.618,-8.274,-0.55],
      [-9.379,2.458,-0.55],
      [5.816,7.758,-0.55],
      [9.569,-2.954,-0.55],
      [2.022,0.037,12.042],
      [2.022,0.037,11.192],
      [0.481,-0.512,11.189],
      [0.481,-0.512,12.035],
      [-5.618,-8.274,11.175],
      [9.569,-2.954,11.202],
      [-9.379,2.458,11.175],
      [1.131,-1.935,11.189],
      [1.131,-1.935,12.045],
      [2.392,-1.365,11.192],
      [2.392,-1.365,12.05],
      [5.816,7.758,11.202],
    ],
    faces: [
      [2,0,1],
      [0,2,3],
      [6,7,5],
      [4,5,7],
      [8,0,3],
      [3,9,8],
      [10,1,0],
      [0,8,10],
      [7,6,11],
      [11,12,7],
      [12,11,13],
      [13,14,12],
      [2,15,9],
      [9,3,2],
      [1,10,2],
      [15,2,10],
      [5,4,13],
      [14,13,4],
      [11,6,8],
      [10,8,6],
      [11,8,9],
      [10,6,15],
      [13,11,9],
      [5,15,6],
      [13,9,5],
      [15,5,9],
      [7,12,14],
      [14,4,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.619,-8.287],[9.569,-2.966]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.6,0.691],[3.79,5.35,0.65],[6.36,7.93,0.65],[8.94,10.5,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.14,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[5.766,7.887],[-9.422,2.567]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.6,0.691],[3.79,5.35,0.65],[6.36,7.93,0.65],[8.94,10.5,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-5658-amsterdam",
  name: "Anjeliersstraat 56–58 (Amsterdam)",
  description: "Anjeliersstraat 56–58 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01315/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
