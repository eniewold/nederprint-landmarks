// Vijzelstraat 67 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175160",
  origin: [121329.8,486435.37],
  groundHeight: 44.178,
  groundSamplePoints: [[-3.488,0.788],[-3.103,2.587],[-3.872,-1.011],[-4.514,1.008]],
  groundNapM: 1.188,
  parts: [
  {
    vertices: [
      [-2.935,-3.086,-0.55],
      [-1.397,4.11,-0.55],
      [2.942,3.02,-0.55],
      [1.436,-4.016,-0.55],
      [2.862,2.649,-0.55],
      [-1.084,-3.48,-0.55],
      [-1.612,3.104,-0.55],
      [-1.612,3.104,10.382],
      [-2.935,-3.086,10.592],
      [-1.397,4.11,15.304],
      [-1.612,3.104,13.627],
      [-1.084,-3.48,13.811],
      [1.436,-4.016,10.042],
      [2.942,3.02,15.155],
      [2.862,2.649,10.197],
      [0.398,2.899,14.034],
      [0.398,2.899,13.791],
      [2.862,2.649,14.533],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [4,1,2],
      [6,4,5],
      [1,4,6],
      [7,6,0],
      [0,8,7],
      [7,1,6],
      [7,10,9],
      [1,7,9],
      [12,5,3],
      [5,12,11],
      [8,0,5],
      [5,11,8],
      [1,9,13],
      [13,2,1],
      [4,14,12],
      [12,3,4],
      [17,16,14],
      [16,17,15],
      [10,7,16],
      [16,15,10],
      [2,13,14],
      [14,4,2],
      [17,14,13],
      [8,16,7],
      [16,8,11],
      [12,14,11],
      [16,11,14],
      [15,13,9],
      [9,10,15],
      [13,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.398,4.103],[-2.937,-3.092]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,4.14,0.565],[5.22,7.52,0.565],[8.42,10.72,0.565]],
    depth: 0.41,
    arch: 0,
    crown: 11.36,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelstraat-67-amsterdam",
  name: "Vijzelstraat 67 (Amsterdam)",
  description: "Vijzelstraat 67 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01107/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005292?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
