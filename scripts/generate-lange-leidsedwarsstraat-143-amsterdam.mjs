// Lange Leidsedwarsstraat 143 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172820",
  origin: [120927.26,486189.28],
  groundHeight: 43.848,
  groundSamplePoints: [[-8.39,-7.739],[-9.441,-6.564],[-7.34,-8.913],[-9.173,-8.439]],
  groundNapM: 0.858,
  parts: [
  {
    vertices: [
      [-5.284,-9.194,-0.55],
      [-9.485,-4.496,-0.55],
      [5.248,9.155,-0.55],
      [9.529,4.534,-0.55],
      [4.566,-0.065,-0.55],
      [0.234,4.509,-0.55],
      [4.566,-0.065,3.341],
      [9.529,4.534,3.4],
      [4.566,-0.065,12.507],
      [2.829,1.769,3.336],
      [2.829,1.769,9.007],
      [2.829,1.769,12.5],
      [0.234,4.509,12.491],
      [0.234,4.509,3.33],
      [-9.485,-4.496,12.286],
      [5.248,9.155,3.389],
      [0.788,3.907,12.493],
      [0.788,3.907,8.95],
      [0.788,3.907,3.331],
      [-5.284,-9.194,12.299],
      [1.656,1.86,9.057],
      [1.656,1.86,12.486],
    ],
    faces: [
      [4,0,1],
      [4,2,3],
      [5,4,1],
      [2,4,5],
      [6,4,3],
      [3,7,6],
      [10,11,8],
      [6,9,10],
      [10,8,6],
      [1,14,13],
      [13,5,1],
      [12,13,14],
      [5,13,2],
      [15,2,13],
      [13,12,17],
      [17,18,13],
      [16,17,12],
      [2,15,3],
      [7,3,15],
      [14,1,0],
      [0,19,14],
      [6,0,4],
      [6,8,19],
      [0,6,19],
      [18,17,9],
      [10,9,17],
      [20,21,11],
      [11,10,20],
      [17,16,20],
      [21,20,16],
      [15,13,18],
      [6,7,9],
      [15,18,9],
      [15,9,7],
      [20,10,17],
      [8,11,21],
      [14,19,21],
      [16,12,21],
      [8,21,19],
      [14,21,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.485,-4.49],[-5.283,-9.187]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.88,0.653],[4.07,5.91,0.65],[6.92,8.76,0.65],[9.77,11.62,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.26,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-143-amsterdam",
  name: "Lange Leidsedwarsstraat 143 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 143 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01298/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
