// Spuistraat 297 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175506",
  origin: [121063.76,486919.51],
  groundHeight: 43.842,
  groundSamplePoints: [[-4.652,-0.065],[-4.56,1.356],[-4.745,-1.486],[-5.7,0.003]],
  groundNapM: 0.852,
  parts: [
  {
    vertices: [
      [-3.49,-2.98,-0.55],
      [-3.52,-2.935,-0.55],
      [-3.119,2.706,-0.55],
      [3.213,3.096,-0.55],
      [3.403,-2.595,-0.55],
      [3.333,-0.511,-0.55],
      [-3.41,-1.396,-0.55],
      [-3.49,-2.98,14.079],
      [3.403,-2.595,14.199],
      [-3.41,-1.396,14.553],
      [-3.52,-2.935,14.093],
      [-3.119,2.706,14.304],
      [3.213,3.096,14.584],
      [3.333,-0.511,14.822],
    ],
    faces: [
      [6,4,0],
      [0,1,6],
      [5,2,3],
      [4,6,5],
      [2,5,6],
      [7,0,4],
      [4,8,7],
      [10,6,1],
      [6,10,9],
      [11,2,6],
      [6,9,11],
      [2,11,3],
      [12,3,11],
      [7,1,0],
      [1,7,10],
      [3,12,5],
      [13,5,12],
      [5,13,8],
      [8,4,5],
      [11,9,13],
      [13,12,11],
      [10,7,9],
      [13,9,8],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.12,2.69],[-3.49,-2.995]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.95,0.61],[5.03,7.31,0.58],[8.21,10.5,0.58],[11.4,13.68,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.32,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-297-amsterdam",
  name: "Spuistraat 297 (Amsterdam)",
  description: "Spuistraat 297 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01343/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
