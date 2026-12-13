// Spuistraat 53 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246628",
  origin: [121302.55,487670.62],
  groundHeight: 44.123,
  groundSamplePoints: [[-4.022,3.183],[-2.971,4.318],[-5.073,2.049],[-4.792,3.897]],
  groundNapM: 1.133,
  parts: [
  {
    vertices: [
      [-5.132,-0.019,-0.55],
      [-0.928,4.52,-0.55],
      [5.072,0.119,-0.55],
      [1.008,-4.595,-0.55],
      [-1.016,4.367,-0.55],
      [-4.174,-0.731,-0.55],
      [2.848,-2.46,-0.55],
      [-0.928,4.52,8.977],
      [-1.016,4.367,5.94],
      [-1.016,4.367,9.258],
      [-0.813,4.218,6.024],
      [-0.813,4.218,9.249],
      [2.848,-2.46,14.154],
      [5.072,0.119,8.659],
      [-2.914,2.142,13.98],
      [-2.914,2.142,6.007],
      [-3.212,1.846,6.004],
      [-3.212,1.846,13.251],
      [1.008,-4.595,9.23],
      [-4.174,-0.731,8.7],
      [-4.174,-0.731,6.381],
      [-5.132,-0.019,5.981],
    ],
    faces: [
      [5,0,4],
      [4,1,2],
      [5,6,3],
      [6,5,4],
      [6,4,2],
      [8,1,4],
      [8,9,7],
      [1,8,7],
      [9,8,10],
      [10,11,9],
      [2,13,6],
      [12,6,13],
      [1,7,13],
      [13,2,1],
      [16,17,15],
      [14,15,17],
      [15,14,11],
      [11,10,15],
      [6,12,18],
      [18,3,6],
      [20,5,3],
      [20,18,19],
      [18,20,3],
      [8,4,0],
      [0,21,8],
      [19,16,20],
      [16,19,17],
      [21,0,5],
      [5,20,21],
      [7,9,11],
      [12,13,11],
      [11,14,12],
      [7,11,13],
      [17,19,18],
      [18,12,14],
      [14,17,18],
      [10,8,15],
      [21,20,16],
      [15,8,16],
      [21,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.93,4.535],[-5.133,-0.003]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.17,0.646],[4.25,5.47,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.11,
    sill: true,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-53-amsterdam",
  name: "Spuistraat 53 (Amsterdam)",
  description: "Spuistraat 53 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00249/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
