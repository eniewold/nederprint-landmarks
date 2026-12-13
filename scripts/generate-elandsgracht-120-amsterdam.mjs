// Elandsgracht 120 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168926",
  origin: [120399.06,486947.1],
  groundHeight: 43.655,
  groundSamplePoints: [[3.13,-5.931],[1.602,-6.737],[4.658,-5.125],[3.62,-6.86]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [5.556,-3.136,-0.55],
      [-0.556,-6.361,-0.55],
      [-5.559,3.118,-0.55],
      [0.552,6.345,-0.55],
      [4.106,-0.389,-0.55],
      [-2.038,-3.552,-0.55],
      [0.552,6.345,16.519],
      [-5.559,3.118,16.586],
      [-2.038,-3.552,20.13],
      [-0.556,-6.361,16.617],
      [5.556,-3.136,16.659],
      [4.106,-0.389,20.096],
      [0.895,3.649,19.261],
      [0.895,3.649,17.723],
      [-2.061,2.014,17.787],
      [-2.061,2.014,19.266],
      [2.394,0.728,19.267],
      [-3.996,1.555,19.268],
      [-3.996,1.555,17.573],
      [-2.491,-1.744,19.275],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [2,7,6],
      [6,3,2],
      [9,5,1],
      [5,9,8],
      [7,2,5],
      [5,8,7],
      [9,1,0],
      [0,10,9],
      [4,11,10],
      [10,0,4],
      [3,6,4],
      [11,4,6],
      [14,15,12],
      [12,13,14],
      [12,16,13],
      [17,18,19],
      [18,17,14],
      [15,14,17],
      [9,10,11],
      [11,8,9],
      [18,7,19],
      [18,14,7],
      [6,7,14],
      [8,19,7],
      [13,6,14],
      [19,8,16],
      [6,13,11],
      [11,16,8],
      [16,11,13],
      [16,12,15],
      [17,19,15],
      [16,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.556,-6.349],[5.556,-3.125]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.74,3.48,0.532],[4.74,7.0,0.532],[8.01,10.28,0.532],[11.29,13.55,0.532],[14.54,16.8,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 17.18,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-120-amsterdam",
  name: "Elandsgracht 120 (Amsterdam)",
  description: "Elandsgracht 120 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00182/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
