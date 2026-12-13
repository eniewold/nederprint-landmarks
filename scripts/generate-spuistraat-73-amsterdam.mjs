// Spuistraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012253870",
  origin: [121266.71,487628.29],
  groundHeight: 43.512,
  groundSamplePoints: [[-4.247,3.084],[-3.115,4.456],[-5.379,1.711],[-5.057,3.752]],
  groundNapM: 0.522,
  parts: [
  {
    vertices: [
      [-4.4,0.736,-0.55],
      [-3.029,2.367,-0.55],
      [-0.94,4.954,-0.55],
      [5.221,0.757,-0.55],
      [1.25,-5.071,-0.55],
      [-5.469,-0.535,-0.55],
      [-5.302,-0.336,-0.55],
      [-5.224,-0.4,-0.55],
      [-4.32,0.677,-0.55],
      [-3.029,2.367,9.298],
      [-4.4,0.736,9.184],
      [-4.32,0.677,9.182],
      [-0.94,4.954,9.479],
      [5.221,0.757,9.37],
      [1.25,-5.071,8.978],
      [-5.224,-0.4,9.106],
      [-5.469,-0.535,9.094],
      [-5.302,-0.336,9.108],
    ],
    faces: [
      [1,2,3],
      [7,4,5],
      [5,6,7],
      [8,0,1],
      [8,4,7],
      [4,1,3],
      [1,4,8],
      [10,1,0],
      [1,10,9],
      [11,0,8],
      [0,11,10],
      [9,2,1],
      [2,9,12],
      [2,12,13],
      [13,3,2],
      [3,13,14],
      [14,4,3],
      [15,8,7],
      [8,15,11],
      [14,5,4],
      [5,14,16],
      [6,17,15],
      [15,7,6],
      [16,6,5],
      [6,16,17],
      [9,10,11],
      [13,12,9],
      [16,14,15],
      [15,17,16],
      [13,9,14],
      [15,14,11],
      [11,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.941,4.969],[-5.47,-0.52]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.1,0.548],[3.73,5.46,0.548],[6.92,8.64,0.548]],
    depth: 0.41,
    arch: 0,
    crown: 9.11,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-73-amsterdam",
  name: "Spuistraat 73 (Amsterdam)",
  description: "Spuistraat 73 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00260/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
