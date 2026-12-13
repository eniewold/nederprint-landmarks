// Koningsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571660",
  origin: [121910.51,487323.42],
  groundHeight: 44.62,
  groundSamplePoints: [[-4.593,-5.027],[-3.83,-5.732],[-5.355,-4.321],[-5.306,-5.797]],
  groundNapM: 1.63,
  parts: [
  {
    vertices: [
      [2.138,5.434,-0.55],
      [5.208,2.64,-0.55],
      [-2.151,-5.447,-0.55],
      [-5.201,-2.625,-0.55],
      [1.062,4.253,-0.55],
      [-1.089,1.891,-0.55],
      [-2.151,-5.447,11.19],
      [5.208,2.64,11.213],
      [-5.201,-2.625,11.033],
      [-1.089,1.891,12.436],
      [-1.089,1.891,11.046],
      [-0.223,0.92,11.095],
      [-0.223,0.92,12.49],
      [1.898,2.858,11.111],
      [1.898,2.858,12.33],
      [2.138,5.434,11.057],
      [1.062,4.253,11.053],
      [1.062,4.253,12.247],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [1,5,4],
      [5,1,2],
      [1,7,6],
      [6,2,1],
      [8,3,2],
      [2,6,8],
      [9,10,11],
      [11,12,9],
      [14,11,13],
      [11,14,12],
      [0,15,1],
      [7,1,15],
      [8,5,3],
      [5,8,10],
      [16,17,13],
      [14,13,17],
      [16,0,4],
      [0,16,15],
      [10,4,5],
      [10,9,17],
      [4,10,16],
      [16,10,17],
      [8,6,11],
      [11,10,8],
      [15,16,13],
      [7,11,6],
      [7,15,13],
      [13,11,7],
      [12,14,9],
      [17,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.201,-2.625],[-2.151,-5.446]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.03,0.72],[5.11,7.3,0.58],[8.2,10.39,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.03,
    sill: true,
    ledge: 4.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-3-amsterdam",
  name: "Koningsstraat 3 (Amsterdam)",
  description: "Koningsstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01095/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
